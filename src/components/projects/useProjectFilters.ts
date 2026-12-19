import { useCallback, useMemo, useState } from "react"

import type { Project, SortOption } from "./types"
import { filterProjects } from "@/lib/projects"

export function useProjectFilters(projects: Project[]) {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<SortOption>("stars")
  const [languageFilter, setLanguageFilter] = useState("all")

  const filteredProjects = useMemo(
    () => filterProjects(projects, searchTerm, sortBy, languageFilter),
    [projects, searchTerm, sortBy, languageFilter]
  )

  const uniqueLanguages = useMemo(
    () =>
      Array.from(
        new Set(projects.map((project) => project.language).filter((language): language is string => Boolean(language)))
      ),
    [projects]
  )

  const hasActiveFilters = searchTerm !== "" || languageFilter !== "all"

  const clearFilters = useCallback(() => {
    setSearchTerm("")
    setLanguageFilter("all")
  }, [])

  return {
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
  }
}
