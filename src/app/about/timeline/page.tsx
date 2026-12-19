"use client"

import TimelineSection from "@/components/TimelineSection"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useI18n } from "@/lib/i18n"

export default function TimelinePage() {
  const { t } = useI18n()

  return (
    <div className="mx-auto w-full max-w-5xl">
      <Link
        href="/about"
        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-sm text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:text-sm mb-4"
      >
        <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        {t.about.backToAbout}
      </Link>
      <TimelineSection />
    </div>
  )
}
