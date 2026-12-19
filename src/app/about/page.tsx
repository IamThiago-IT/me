"use client"

import { Skeleton } from "@/components/ui/skeleton"
import { AboutLink } from "@/components/about/AboutLink"
import { LanguagesGrid } from "@/components/about/LanguagesGrid"
import { SkillsGrid } from "@/components/about/SkillsGrid"
import { useAboutData } from "@/components/about/useAboutData"
import { useI18n } from "@/lib/i18n"

export default function Sobre() {
  const { t } = useI18n()
  const { skills, langs, loading, error } = useAboutData()

  return (
    <div className="mx-auto w-full max-w-5xl">
      <header className="mx-auto max-w-3xl border-b border-border pb-10 sm:pb-14">
        <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl [font-family:var(--font-display)]">
          {t.about.title}
        </h1>
        <p className="mt-5 max-w-[60ch] text-balance text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-8">
          {t.about.description}
        </p>
      </header>

      {error && (
        <p role="alert" className="mt-6 rounded-2xl border border-border bg-card py-4 px-4 text-sm text-destructive">
          {t.projects.loadError}
        </p>
      )}

      <section className="border-b border-border py-10 sm:py-14" aria-labelledby="skills-title">
        <h2 id="skills-title" className="text-xl font-semibold tracking-tight text-foreground [font-family:var(--font-display)]">
          {t.about.skills}
        </h2>

        {loading ? (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 sm:gap-4">
            {Array.from({ length: 7 }).map((_, index) => (
              <Skeleton key={index} className="h-12 w-full rounded-2xl" />
            ))}
          </div>
        ) : (
          <SkillsGrid skills={skills} />
        )}
      </section>

      <section className="border-b border-border py-10 sm:py-14" aria-labelledby="languages-title">
        <h2 id="languages-title" className="text-xl font-semibold tracking-tight text-foreground [font-family:var(--font-display)]">
          {t.about.languages}
        </h2>

        {loading ? (
          <div className="mt-5 space-y-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="h-12 w-full rounded-2xl" />
            ))}
          </div>
        ) : (
          <LanguagesGrid languages={langs} />
        )}
      </section>

      <div className="grid gap-3 pt-6 sm:gap-4">
        <AboutLink
          href="/about/timeline"
          title={t.about.myJourney}
          description={t.about.journeyDescription}
          action={t.about.viewTimeline}
        />
        <AboutLink
          href="/about/certificates"
          title={t.about.certificates}
          description={t.about.certificatesDescription}
          action={t.about.viewCertificates}
        />
      </div>
    </div>
  )
}
