/**
 * Camada de consumo da API pública do TabNews.
 *
 * Princípios aplicados aqui:
 * - Um único ponto de entrada (`fetchTabNewsJson`) com timeout, retry e backoff.
 * - Cache no lado do servidor via `fetch` do Next (`force-cache` + `revalidate`),
 *   evitando martelar a API e protegendo contra rate limit.
 * - Paginação com limite (nunca `while(true)`), early-stop e `with_children=false`.
 * - Filtragem (`status === "published"` + conteúdo raiz), dedupe e ordenação.
 * - Mapeamento fiel dos campos reais da API (`owner_username`, `published_at`, ...).
 * - Sem `axios`, sem `console.log` de ruído, sem dados fabricados.
 *
 * Referência da API: https://www.tabnews.com.br/api/v1
 *   GET /contents?page=&per_page=&strategy=&with_children=
 *   GET /contents/{username}?page=&per_page=&strategy=&with_children=
 *   GET /contents/{username}/{slug}
 */

const TABNEWS_API_URL = "https://www.tabnews.com.br";
const TABNEWS_API_BASE_URL = "https://www.tabnews.com.br/api/v1";
const TABNEWS_USERNAME = "IamThiagoIT";

/** Máximo aceito pela API; reduz número de requisições. */
const PER_PAGE = 100;
/** Trava de segurança para nunca paginar indefinidamente. */
const MAX_PAGES = 50;
/** Timeout por requisição. */
const REQUEST_TIMEOUT_MS = 10_000;
/** Número de retentativas para falhas transitórias (429/5xx/rede). */
const MAX_RETRIES = 2;
/** Janela de revalidação do cache do Next (1 hora). */
const TABNEWS_REVALIDATE_SECONDS = 60 * 60;
/** Tamanho padrão do resumo. */
const EXCERPT_MAX_LENGTH = 200;
/** Limite de tags extraídas. */
const MAX_TAGS = 5;
/** Tags padrão quando não há hashtag no conteúdo. */
const DEFAULT_TAGS = ["Desenvolvimento", "Programação"];
/** Fallback de imagem de capa. */
const FALLBACK_COVER_IMAGE = "/placeholder.svg";
/** Autor padrão quando `owner_username` está ausente. */
const FALLBACK_AUTHOR = TABNEWS_USERNAME;

export type TabNewsStrategy = "new" | "old" | "relevant";

/** Erro tipado da camada de consumo da API do TabNews. */
export class TabNewsApiError extends Error {
  readonly status?: number;
  readonly url?: string;

  constructor(message: string, options?: { status?: number; url?: string; cause?: unknown }) {
    super(message, options?.cause !== undefined ? { cause: options.cause } : undefined);
    this.name = "TabNewsApiError";
    this.status = options?.status;
    this.url = options?.url;
  }
}

export interface TabNewsArticle {
  id: string;
  owner_username?: string;
  slug: string;
  title: string;
  /** Corpo em Markdown. Presente no endpoint de item; AUSENTE nas listagens. */
  body?: string;
  status: string;
  type?: string;
  source_url?: string;
  created_at: string;
  updated_at: string;
  published_at?: string;
  deleted_at?: string | null;
  tabcoins: number;
  owner_id?: string;
  parent_id?: string | null;
  children_deep_count?: number;
}

export interface BlogArticle {
  id: string;
  title: {
    pt: string;
    en: string;
  };
  excerpt: {
    pt: string;
    en: string;
  };
  content: {
    pt: string;
    en: string;
  };
  date: string;
  author: {
    pt: string;
    en: string;
  };
  coverImage: string;
  tags: {
    pt: string[];
    en: string[];
  };
  tabcoins: number;
  slug: string;
}

export interface TransformedArticle {
  id: string;
  title: string;
  slug: string;
  date: string;
  author: string;
  excerpt: string;
  tabcoins: number;
  tags: string[];
  coverImage: string;
}

/* ------------------------------------------------------------------ */
/* Núcleo HTTP: timeout + retry + cache                                */
/* ------------------------------------------------------------------ */

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Limita o tempo de espera sem abortar o `fetch` subjacente.
 * NÃO passamos `signal` ao `fetch` porque isso desativa o cache do Next;
 * aqui apenas paramos de aguardar. A resposta tardia ainda pode ser cacheada.
 */
function withTimeout<T>(promise: Promise<T>, ms: number, url: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      // Erro simples (não `TabNewsApiError`) para que timeout seja retentado.
      reject(new Error(`Timeout ao consultar a API do TabNews: ${url}`));
    }, ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

function parseRetryAfter(header: string | null): number | undefined {
  if (!header) return undefined;
  const seconds = Number(header);
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
  const date = Date.parse(header);
  if (!Number.isNaN(date)) return Math.max(0, date - Date.now());
  return undefined;
}

function retryDelayMs(attempt: number, retryAfterHeader?: string | null): number {
  const retryAfter = parseRetryAfter(retryAfterHeader ?? null);
  if (retryAfter !== undefined) return retryAfter;
  return 500 * 2 ** attempt; // backoff exponencial (determinístico, cache-friendly)
}

/**
 * Faz um GET JSON na API do TabNews com timeout, retry em falhas
 * transitórias (429/5xx/rede) e cache do Next. Erros 4xx não são retentados.
 */
async function fetchTabNewsJson(url: string): Promise<unknown> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      // Sem `signal` no `fetch`: passar `signal` desativa o cache do Next.
      const response = await withTimeout(
        fetch(url, {
          headers: { Accept: "application/json" },
          cache: "force-cache",
          next: { revalidate: TABNEWS_REVALIDATE_SECONDS },
        }),
        REQUEST_TIMEOUT_MS,
        url,
      );

      if (response.ok) {
        return await withTimeout(response.json(), REQUEST_TIMEOUT_MS, url);
      }

      const status = response.status;

      // Falhas transitórias: retenta com backoff (respeita Retry-After).
      if ((status === 429 || status >= 500) && attempt < MAX_RETRIES) {
        await sleep(retryDelayMs(attempt, response.headers.get("retry-after")));
        continue;
      }

      throw new TabNewsApiError(`API do TabNews retornou status ${status}`, { status, url });
    } catch (error) {
      lastError = error;

      // Erros não transitórios (4xx que não são 429) não são retentados.
      if (
        error instanceof TabNewsApiError &&
        error.status !== undefined &&
        error.status !== 429 &&
        error.status < 500
      ) {
        throw error;
      }

      // Falha de rede / timeout / 429 / 5xx: retenta com backoff.
      if (attempt < MAX_RETRIES) {
        await sleep(retryDelayMs(attempt));
        continue;
      }

      if (error instanceof TabNewsApiError) throw error;
      throw new TabNewsApiError("Falha ao consultar a API do TabNews", { url, cause: error });
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new TabNewsApiError("Falha ao consultar a API do TabNews", { url });
}

/* ------------------------------------------------------------------ */
/* Coleta + normalização                                               */
/* ------------------------------------------------------------------ */

/** Conteúdo raiz (não é comentário/resposta) e publicado. */
function isPublishedRootContent(article: TabNewsArticle): boolean {
  return article.status === "published" && !article.parent_id && !article.deleted_at;
}

function articleSortKey(article: TabNewsArticle): number {
  const date = article.published_at ?? article.created_at;
  const time = Date.parse(date);
  return Number.isNaN(time) ? 0 : time;
}

/**
 * Busca TODAS as páginas (com limite), filtra conteúdo raiz publicado,
 * remove duplicatas e ordena por data de publicação (mais recente primeiro).
 */
async function fetchAllTabNewsArticles(
  username: string,
  strategy: TabNewsStrategy,
): Promise<TabNewsArticle[]> {
  const safeUsername = encodeURIComponent(username);
  const collected: TabNewsArticle[] = [];

  for (let page = 1; page <= MAX_PAGES; page++) {
    const url =
      `${TABNEWS_API_BASE_URL}/contents/${safeUsername}` +
      `?page=${page}&per_page=${PER_PAGE}&strategy=${strategy}&with_children=false`;

    const data = await fetchTabNewsJson(url);

    if (!Array.isArray(data)) {
      throw new TabNewsApiError("Formato inesperado: esperado um array de conteúdos.", { url });
    }

    if (data.length === 0) break; // não há mais páginas

    collected.push(...(data as TabNewsArticle[]));

    if (data.length < PER_PAGE) break; // última página
  }

  const seen = new Set<string>();
  return collected
    .filter(isPublishedRootContent)
    .filter((article) => {
      const key = article.id || article.slug;
      if (!key) return false;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => articleSortKey(b) - articleSortKey(a));
}

/* ------------------------------------------------------------------ */
/* Formatação de texto                                                 */
/* ------------------------------------------------------------------ */

/** Remove Markdown/HTML e gera um resumo em texto puro. */
export function generateExcerpt(content: string | undefined, maxLength = EXCERPT_MAX_LENGTH): string {
  if (!content) return "";

  const plainText = content
    .replace(/```[\s\S]*?```/g, " ") // blocos de código
    .replace(/`([^`]+)`/g, "$1") // código inline
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ") // imagens
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // links inline -> mantém o texto
    .replace(/\[([^\]]+)\]\[[^\]]*\]/g, "$1") // links de referência
    .replace(/<[^>]+>/g, " ") // HTML
    .replace(/^#{1,6}\s+/gm, "") // títulos
    .replace(/^\s*>\s?/gm, "") // citações
    .replace(/\*\*|__|\*|~~|~/g, "") // ênfase / strikethrough (não toca `_` em palavras)
    .replace(/\s+/g, " ") // quebras de linha
    .trim();

  if (plainText.length <= maxLength) return plainText;

  // Corta em limite de palavra e adiciona reticências.
  const sliced = plainText.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(" ");
  const trimmed = (lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced).trimEnd();
  return `${trimmed}...`;
}

/** Extrai hashtags (`#tag`) únicas, sem símbolo, com limite. */
export function extractTags(content: string | undefined): string[] {
  if (!content) return DEFAULT_TAGS;

  const matches = content.match(/#([\p{L}\p{N}_]+)/gu);
  if (!matches) return DEFAULT_TAGS;

  const seen = new Set<string>();
  const tags: string[] = [];
  for (const match of matches) {
    const tag = match.slice(1);
    if (!tag || /^\d+$/.test(tag)) continue; // ignora `#123` (não é hashtag de tópico)
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    tags.push(tag);
    if (tags.length >= MAX_TAGS) break;
  }

  return tags.length > 0 ? tags : DEFAULT_TAGS;
}

/* ------------------------------------------------------------------ */
/* API pública                                                         */
/* ------------------------------------------------------------------ */

/**
 * Lista conteúdos raiz publicados de um usuário, paginados, ordenados por
 * data. Substitui o antigo `fetchTabNewsArticles` e `fetchUserContents`.
 */
export async function fetchTabNewsArticles(
  username: string = TABNEWS_USERNAME,
  strategy: TabNewsStrategy = "new",
): Promise<TransformedArticle[]> {
  const articles = await fetchAllTabNewsArticles(username, strategy);
  return articles.map(transformArticle);
}

/** Alias semântico para `fetchTabNewsArticles`. */
export async function fetchUserContents(
  username: string,
  strategy: TabNewsStrategy = "new",
): Promise<TransformedArticle[]> {
  return fetchTabNewsArticles(username, strategy);
}

function transformArticle(article: TabNewsArticle): TransformedArticle {
  const body = article.body ?? "";
  return {
    id: article.slug,
    title: article.title?.trim() || "Sem título",
    slug: article.slug,
    date: article.published_at ?? article.created_at,
    author: article.owner_username?.trim() || FALLBACK_AUTHOR,
    // O endpoint de listagem não retorna `body`; nesse caso o resumo fica vazio
    // (não fabricamos conteúdo). O endpoint de item (`/{user}/{slug}`) retorna `body`.
    excerpt: generateExcerpt(body),
    tabcoins: typeof article.tabcoins === "number" ? article.tabcoins : 0,
    // Sem `body` (listagem) não há como extrair hashtags; não fabricamos tags.
    tags: body ? extractTags(body) : [],
    coverImage: FALLBACK_COVER_IMAGE,
  };
}

/** Artigos em formato `BlogArticle` (usado por `blog-data`). */
export async function getTabNewsArticles(
  username: string = TABNEWS_USERNAME,
  strategy: TabNewsStrategy = "relevant",
): Promise<TabNewsArticle[]> {
  return fetchAllTabNewsArticles(username, strategy);
}

/** Um único conteúdo raiz publicado por slug (endpoint de item, retorna `body`). */
export async function getTabNewsArticleBySlug(
  slug: string,
  username: string = TABNEWS_USERNAME,
): Promise<TabNewsArticle | null> {
  const safeUsername = encodeURIComponent(username);
  const safeSlug = encodeURIComponent(slug);
  const url = `${TABNEWS_API_BASE_URL}/contents/${safeUsername}/${safeSlug}`;

  try {
    const data = await fetchTabNewsJson(url);
    if (!data || typeof data !== "object") return null;

    const article = data as TabNewsArticle;
    if (article.status && article.status !== "published") return null;
    if (article.deleted_at) return null;

    return article;
  } catch (error) {
    console.error("Error fetching TabNews article:", error);
    return null;
  }
}

/** Converte conteúdos do TabNews no formato `BlogArticle`. */
export function convertTabNewsToBlogs(articles: TabNewsArticle[]): BlogArticle[] {
  return articles.map((article) => {
    const body = article.body ?? "";
    const tags = extractTags(body);
    return {
      id: article.slug,
      title: {
        pt: article.title ?? "",
        en: article.title ?? "", // keep same title for both languages
      },
      excerpt: {
        pt: generateExcerpt(body),
        en: generateExcerpt(body),
      },
      content: {
        pt: body,
        en: body, // keep same content for both languages
      },
      date: article.published_at ?? article.created_at,
      author: {
        pt: article.owner_username?.trim() || "Thiago Desenvolvedor",
        en: article.owner_username?.trim() || "Thiago Developer",
      },
      coverImage: FALLBACK_COVER_IMAGE + "?height=400&width=800",
      tags: {
        pt: tags,
        en: tags,
      },
      tabcoins: typeof article.tabcoins === "number" ? article.tabcoins : 0,
      slug: article.slug,
    };
  });
}

export { TABNEWS_API_URL, TABNEWS_API_BASE_URL, TABNEWS_USERNAME };
