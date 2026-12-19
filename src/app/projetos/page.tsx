"use client"

import { useEffect, useState } from "react"

import { FeaturedProjects } from "@/components/projects/FeaturedProjects"
import { ProjectCard } from "@/components/projects/ProjectCard"
import { ProjectEmptyState } from "@/components/projects/ProjectEmptyState"
import { ProjectFilters } from "@/components/projects/ProjectFilters"
import { useProjectFilters } from "@/components/projects/useProjectFilters"
import type { Project } from "@/components/projects/types"
import { MetadataSetter } from "@/components/MetadataSetter"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { getGithubProjects } from "@/lib/github"
import { useI18n } from "@/lib/i18n"

export default function Projetos() {
  const { t } = useI18n()
  const [projects, setProjects] = useState<Project[]>([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const {
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
    languageFilter,
    setLanguageFilter,
    filteredProjects,
    uniqueLanguages,
    hasActiveFilters,
    clearFilters,
  } = useProjectFilters(projects)

  const loadProjects = async () => {
    setLoading(true)
    try {
      const newProjects: Project[] = await getGithubProjects(page, 30)
      setProjects((previousProjects) => {
        const existingIds = new Set(previousProjects.map((project) => project.id))
        const uniqueNewProjects = newProjects.filter((project) => !existingIds.has(project.id))
        return [...previousProjects, ...uniqueNewProjects]
      })
      setPage((previousPage) => previousPage + 1)
      setError(null)
    } catch {
      setError(t.projects.loadError)
    }
    setLoading(false)
  }

  useEffect(() => {
    if (page === 1) {
      loadProjects()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="w-full">
      <MetadataSetter title={t.projects.title} />
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 max-w-3xl sm:mb-12">
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-[-0.035em] sm:text-5xl [font-family:var(--font-display)]">
            {t.projects.title}
          </h1>
          <p className="mt-4 max-w-[62ch] text-sm leading-7 text-muted-foreground sm:text-base">
            {t.projects.description}
          </p>
        </header>

        <FeaturedProjects />

        <ProjectFilters
          searchTerm={searchTerm}
          onSearchTermChange={setSearchTerm}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          languageFilter={languageFilter}
          onLanguageFilterChange={setLanguageFilter}
          uniqueLanguages={uniqueLanguages}
        />

        <div className="mb-5 flex items-center justify-between gap-4 sm:mb-6">
          <p className="text-xs text-muted-foreground sm:text-sm">
            {filteredProjects.length} {t.projects.projectsFound}
            {searchTerm && ` ${t.projects.for} "${searchTerm}"`}
            {languageFilter !== "all" && ` ${t.projects.in} ${languageFilter}`}
          </p>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-xs sm:text-sm">
              {t.projects.clearFilters}
            </Button>
          )}
        </div>

        {error ? (
          <div className="rounded-2xl border border-border py-10 text-center sm:py-14" role="alert">
            <p className="text-sm text-destructive sm:text-base">{error}</p>
            <Button variant="outline" size="sm" onClick={loadProjects} className="mt-4">
              {t.projects.tryAgain}
            </Button>
          </div>
        ) : loading && projects.length === 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="space-y-3 rounded-2xl border border-border p-5">
                <Skeleton className="h-5 w-1/3" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-1/4" />
              </div>
            ))}
          </div>
        ) : filteredProjects.length > 0 ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            {!hasActiveFilters && (
              <div className="mt-8 text-center sm:mt-10">
                <Button onClick={loadProjects} disabled={loading} variant="outline" className="min-w-40">
                  {loading ? t.projects.loading : t.projects.showMore}
                </Button>
              </div>
            )}
          </>
        ) : (
          <ProjectEmptyState hasActiveFilters={hasActiveFilters} onClearFilters={clearFilters} />
        )}
      </div>
    </div>
  )
}
