import { fetchTabNewsArticles, TABNEWS_USERNAME, type TransformedArticle } from "@/lib/tabnews-api"
import { BlogContent } from "./blog-content"

// A página é renderizada no servidor; a API do TabNews é consumida com cache
// (`force-cache` + `revalidate` de 1h), então não martelamos o endpoint.
// Falha na API não derruba a página nem cacheia página de erro: exibimos
// estado recuperável e tentamos de novo na próxima requisição.
export const revalidate = 3600

export default async function BlogPage() {
  let articles: TransformedArticle[] = []
  let error = false

  try {
    // Busca no servidor (React Server Component) com cache do Next na API do TabNews.
    articles = await fetchTabNewsArticles(TABNEWS_USERNAME)
  } catch (err) {
    // Falha na API não derruba a página; exibimos estado de erro recuperável.
    console.error("Error loading TabNews articles:", err)
    error = true
  }

  return <BlogContent articles={articles} error={error} />
}
