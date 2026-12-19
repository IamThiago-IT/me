"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"

export function AboutLink({
  href,
  title,
  description,
  action,
}: {
  href: string
  title: string
  description: string
  action: string
}) {
  return (
    <Link
      href={href}
      className="group block cursor-pointer rounded-2xl border border-border/70 bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold tracking-tight text-card-foreground transition-colors group-hover:text-primary [font-family:var(--font-display)]">
            {title}
          </h2>
          <p className="mt-2 line-clamp-2 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-sm text-sm font-medium text-primary">
          {action}
          <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
