"use client"

import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"

export function ProjectEmptyState({
  hasActiveFilters,
  onClearFilters,
}: {
  hasActiveFilters: boolean
  onClearFilters: () => void
}) {
  const { t } = useI18n()

  return (
    <div className="border-y border-border py-12 text-center sm:py-16">
      <p className="text-sm text-muted-foreground sm:text-base">{t.projects.noProjectsFound}</p>
      {hasActiveFilters && (
        <Button variant="outline" size="sm" onClick={onClearFilters} className="mt-4">
          {t.projects.clearFilters}
        </Button>
      )}
    </div>
  )
}
