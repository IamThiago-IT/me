<!--
title: "perf(arquitetura): páginas 100% client-side + cookies() no layout anulam cache, RSC e SEO"
labels: performance, seo, priority:p1
milestone: v0.3 — Performance & SEO
-->

## Contexto

O layout raiz lê `cookies()` para resolver o tema, o que torna **todas as rotas dinâmicas**. Ao mesmo tempo, 25 de 26 páginas são `"use client"` e buscam dados em `useEffect` via server action. Resultado: HTML sem conteúdo, dois round-trips por visita, nenhum cache e nenhum `generateMetadata`.

## Evidências

- `src/app/layout.tsx:33-43` — `await cookies()` no root → dynamic rendering global.
- `src/app/page.tsx:1`, `src/app/about/page.tsx:1`, `src/app/feedbacks/page.tsx:1`, `src/app/services/page.tsx:1` — `"use client"` na página inteira.
- `src/app/feedbacks/page.tsx:36-41`, `src/app/services/page.tsx:55-66`, `src/app/about/page.tsx:22-27` — fetch no `useEffect`, sem `catch`.
- `src/app/projetos/page.tsx:5-6` e `src/app/blog/page.tsx:5` — imports de `lib/github.ts` e `lib/tabnews-api.ts` em componentes client.
- `src/lib/github.ts:2` e `src/lib/tabnews-api.ts:54` — `next: { revalidate: 3600 }` é no-op no browser.
- `src/lib/tabnews-api.ts:178` — `while (true)` sem limite/timeout.
- `src/hooks/useMetadata.ts:5-10` — título via `document.title`.
- Ausentes: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`, `error.tsx`, `global-error.tsx`, `generateMetadata` em `blog/[id]/page.tsx`.

## Impacto

- **SEO**: crawlers recebem skeleton; nenhuma metadata por rota, sem OG/Twitter, sem sitemap, sem canonical.
- **Performance**: TTFB alto (render dinâmico + DB no cliente), LCP ruim, requisições duplicadas, sem ISR/CDN.
- **Resiliência**: GitHub (60 req/h por IP do visitante) e TabNews sem cache; falha de DB = skeleton infinito.
- **Custo**: cada visita executa várias server actions; nada é compartilhado entre usuários.

## Proposta

1. Resolver tema sem tornar tudo dinâmico: manter cookie apenas como preferência, aplicar via script inline (`next-themes` já suporta) e ler cookie só onde for indispensável. Validar com `next build` que rotas de conteúdo voltam a ser estáticas/ISR.
2. Converter páginas de dados para **RSC**: query no servidor + `Suspense` com skeletons + `revalidate`/`unstable_cache` e tags por recurso.
3. Mover integrações externas para o servidor (`lib/server/github.ts`, `lib/server/tabnews.ts`) com timeout, retry/backoff e limite de páginas.
4. Adicionar `error.tsx` global e por grupo de rotas, `loading.tsx` e tratamento explícito de falha de DB.
5. Implementar `metadataBase`, `openGraph`, `twitter`, `alternates`, `sitemap.ts`, `robots.ts`, `manifest.ts` e `generateMetadata` no blog.
6. Corrigir `formatDate` para respeitar o locale ativo (`src/lib/utils.ts:10`).

## Tarefas

- [ ] Auditar `next build` e listar rotas hoje `ƒ (Dynamic)` que podem ser `○/ISR`
- [ ] Remover `cookies()` do root layout (ou isolar em componente folha)
- [ ] Migrar `/`, `/about`, `/services`, `/pagamentos`, `/feedbacks`, `/sponsors`, `/event`, `/projetos`, `/blog` para RSC
- [ ] Criar camada `server/` para GitHub e TabNews com cache e timeouts
- [ ] `Suspense` + `loading.tsx` + `error.tsx` (global e por rota)
- [ ] Metadata por rota + sitemap/robots/manifest/OG image
- [ ] Testes: render SSR contém conteúdo; build sem "Dynamic" inesperado
- [ ] Medir Lighthouse antes/depois e anexar ao PR

## Critérios de aceite

- [ ] HTML inicial de `/projetos`, `/blog` e `/services` já contém o conteúdo (verificável via `curl`)
- [ ] `next build` mostra as rotas de conteúdo como estáticas ou ISR
- [ ] Nenhuma chamada a GitHub/TabNews parte do browser
- [ ] Falha de DB renderiza error boundary com retry (sem skeleton infinito)
- [ ] Lighthouse mobile: Performance ≥ 90 e SEO = 100 nas rotas principais
- [ ] `sitemap.xml` e `robots.txt` acessíveis

## Fora de escopo

- Migração de i18n para `next-intl` com rotas por locale (issue própria)
- CMS headless

## Riscos e rollback

RSC em páginas com muito estado local exige separar componentes client. Entregar por rota, com PRs pequenos e rollback por revert.
