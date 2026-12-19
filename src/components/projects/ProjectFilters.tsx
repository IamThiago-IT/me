"use client"

import { Search, X } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

import type { SortOption } from "./types"

type ProjectFiltersProps = {
  searchTerm: string
  onSearchTermChange: (value: string) => void
  sortBy: SortOption
  onSortByChange: (value: SortOption) => void
  languageFilter: string
  onLanguageFilterChange: (value: string) => void
  uniqueLanguages: string[]
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

const CHIP =
  "cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background hover:bg-primary hover:text-primary-foreground"

export function ProjectFilters({
  searchTerm,
  onSearchTermChange,
  sortBy,
  onSortByChange,
  languageFilter,
  onLanguageFilterChange,
  uniqueLanguages,
}: ProjectFiltersProps) {
  const { t } = useI18n()

  return (
    <div className="mb-8 rounded-2xl border border-border bg-card p-4 sm:mb-10 sm:p-5">
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            placeholder={t.projects.searchPlaceholder}
            aria-label={t.projects.searchPlaceholder}
            value={searchTerm}
            onChange={(event) => onSearchTermChange(event.target.value)}
            className={cn("h-11 rounded-xl border-border bg-background pl-10 pr-10", FOCUS_RING)}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchTermChange("")}
              aria-label={t.projects.clearFilters}
              className={cn(
                "absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:text-foreground",
                FOCUS_RING
              )}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Label htmlFor="sort" className="whitespace-nowrap text-xs text-muted-foreground sm:text-sm">
            {t.projects.sortBy}
          </Label>
          <select
            id="sort"
            value={sortBy}
            onChange={(event) => onSortByChange(event.target.value as SortOption)}
            className={cn(
              "h-11 cursor-pointer rounded-xl border border-border bg-background px-3 text-sm sm:w-44",
              FOCUS_RING
            )}
          >
            <option value="stars">{t.projects.mostStars}</option>
            <option value="name">{t.projects.nameAZ}</option>
            <option value="updated">{t.projects.mostRecent}</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label={t.projects.allLanguages}>
        <Badge asChild variant={languageFilter === "all" ? "default" : "outline"} className={CHIP}>
          <button
            type="button"
            onClick={() => onLanguageFilterChange("all")}
            aria-pressed={languageFilter === "all"}
            className="min-h-9 px-3"
          >
            {t.projects.allLanguages}
          </button>
        </Badge>
        {uniqueLanguages.map((language) => (
          <Badge
            key={language}
            asChild
            variant={languageFilter === language ? "default" : "outline"}
            className={CHIP}
          >
            <button
              type="button"
              onClick={() => onLanguageFilterChange(languageFilter === language ? "all" : language)}
              aria-pressed={languageFilter === language}
              className="min-h-9 px-3"
            >
              {language}
            </button>
          </Badge>
        ))}
      </div>
    </div>
  )
}
