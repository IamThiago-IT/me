"use client"

import { useI18n } from "@/lib/i18n"

import type { AboutLanguage } from "./types"

export function LanguagesGrid({ languages }: { languages: AboutLanguage[] }) {
  const { locale } = useI18n()
  const isPt = locale === "pt-BR"

  return (
    <dl className="mt-5 overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {languages.map((language) => {
        const languageName = isPt ? language.namePt : language.nameEn
        const level = isPt ? language.levelPt : language.levelEn

        return (
          <div
            key={language.id}
            className="grid gap-1 border-t border-border px-4 py-4 first:border-t-0 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-4 sm:px-5"
          >
            <dt className="font-medium text-card-foreground">{languageName}</dt>
            <dd className="flex items-center gap-2 text-sm text-muted-foreground">
              {level}{" "}
              <span className="inline-flex items-center rounded-full border border-border bg-muted px-2 py-0.5 text-xs font-semibold text-foreground">
                {language.cefr}
              </span>
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
