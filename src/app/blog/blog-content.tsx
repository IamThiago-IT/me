"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import type { TransformedArticle } from "@/lib/tabnews-api"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatDate } from "@/lib/utils"
import { Coins, ExternalLink, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { MetadataSetter } from "@/components/MetadataSetter"
import { useI18n } from "@/lib/i18n"

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

interface BlogContentProps {
  articles: TransformedArticle[]
  error?: boolean
}

export function BlogContent({ articles, error = false }: BlogContentProps) {
  const { t } = useI18n()

  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [dateFilter, setDateFilter] = useState<string>("")
  const articlesPerPage = 10

  // Volta para a primeira página sempre que os filtros mudam
  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, dateFilter])

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase())
    const articleDate = new Date(article.date)
    let matchesDate = true

    if (dateFilter === "last7days") {
      const sevenDaysAgo = new Date()
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
      matchesDate = articleDate >= sevenDaysAgo
    } else if (dateFilter === "last30days") {
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
      matchesDate = articleDate >= thirtyDaysAgo
    } else if (dateFilter === "thisYear") {
      const startOfYear = new Date(new Date().getFullYear(), 0, 1)
      matchesDate = articleDate >= startOfYear
    }

    return matchesSearch && matchesDate
  })

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / articlesPerPage))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedArticles = filteredArticles.slice(
    (safePage - 1) * articlesPerPage,
    safePage * articlesPerPage
  )

  if (error) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto">
          <div role="alert" className="text-center py-12 sm:py-16">
            <p className="text-destructive mb-4 text-sm sm:text-base">{t.blog.error}</p>
            <Button variant="outline" size="sm" onClick={() => window.location.reload()} className={FOCUS_RING}>
              {t.blog.tryAgain}
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <MetadataSetter title={t.blog.title} />
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
            {t.blog.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl">
            {t.blog.description}
          </p>
        </header>

        <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              placeholder={t.blog.searchPlaceholder}
              aria-label={t.blog.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`h-11 rounded-xl pl-10 bg-card ${FOCUS_RING}`}
            />
          </div>
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            aria-label={t.blog.dates}
            className={`h-11 px-3 rounded-xl border border-border bg-card text-sm text-foreground shadow-xs cursor-pointer sm:w-44 ${FOCUS_RING}`}
          >
            <option value="">{t.blog.dates}</option>
            <option value="last7days">{t.blog.last7days}</option>
            <option value="last30days">{t.blog.last30days}</option>
            <option value="thisYear">{t.blog.thisYear}</option>
          </select>
        </div>

        <div className="grid gap-4 sm:gap-5">
          {paginatedArticles.map((article) => (
            <Card
              key={article.id}
              className="rounded-2xl border-border shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <CardHeader className="pb-3 sm:pb-4">
                <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4">
                  <CardTitle
                    role="heading"
                    aria-level={2}
                    className="text-base sm:text-lg md:text-xl font-semibold leading-snug flex-1 break-words"
                  >
                    <Link
                      href={`/blog/${article.id}`}
                      className={`text-foreground hover:underline underline-offset-4 rounded-sm transition-colors ${FOCUS_RING}`}
                    >
                      {article.title}
                    </Link>
                  </CardTitle>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <div className="flex items-center text-xs sm:text-sm text-muted-foreground">
                      <Coins className="w-3 h-3 sm:w-4 sm:h-4 mr-1" aria-hidden="true" />
                      <span>{article.tabcoins}</span>
                    </div>
                    <Link
                      href="https://www.tabnews.com.br/IamThiagoIT"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.blog.viewOnTabNews}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground ${FOCUS_RING}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
                <CardDescription className="text-xs sm:text-sm text-muted-foreground">
                  {formatDate(article.date)} • {article.author}
                </CardDescription>
              </CardHeader>
              <CardContent className="pb-3">
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{article.excerpt}</p>
              </CardContent>
              <CardFooter className="flex flex-wrap gap-1.5 sm:gap-2 pt-2">
                {Array.isArray(article.tags) && article.tags.map((tag: string) => (
                  <Badge key={tag} variant="secondary" className="rounded-full text-[11px] font-medium">
                    {tag}
                  </Badge>
                ))}
              </CardFooter>
            </Card>
          ))}
        </div>

        {paginatedArticles.length === 0 && (
          <div role="status" className="text-center py-12 sm:py-16">
            <p className="text-sm sm:text-base text-muted-foreground">{t.blog.noArticles}</p>
          </div>
        )}

        {totalPages > 1 && paginatedArticles.length > 0 && (
          <nav
            aria-label={t.blog.page}
            className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-2 mt-8 sm:mt-10"
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              aria-label={t.blog.previous}
              className={`w-full sm:w-auto h-11 ${FOCUS_RING}`}
            >
              {t.blog.previous}
            </Button>
            <span
              aria-current="page"
              className="text-xs sm:text-sm text-muted-foreground tabular-nums"
            >
              {t.blog.page} {safePage} {t.blog.of} {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              aria-label={t.blog.next}
              className={`w-full sm:w-auto h-11 ${FOCUS_RING}`}
            >
              {t.blog.next}
            </Button>
          </nav>
        )}
      </div>
    </div>
  )
}
