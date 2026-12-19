"use client"

import { ExternalLink, Star } from "lucide-react"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

import type { Project } from "./types"

const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: "bg-yellow-400",
  TypeScript: "bg-blue-500",
  Python: "bg-emerald-500",
  "C++": "bg-pink-500",
  C: "bg-gray-500",
  "C#": "bg-purple-500",
  Go: "bg-cyan-500",
  Rust: "bg-orange-500",
  Ruby: "bg-red-500",
  PHP: "bg-indigo-400",
  Java: "bg-red-400",
  Swift: "bg-orange-400",
  Kotlin: "bg-violet-500",
  HTML: "bg-orange-500",
  CSS: "bg-blue-400",
  Shell: "bg-lime-500",
  Dockerfile: "bg-sky-500",
  Vue: "bg-green-400",
  Svelte: "bg-orange-500",
  Zig: "bg-amber-500",
  Lua: "bg-indigo-500",
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useI18n()

  return (
    <Card
      className="group relative flex h-full flex-col rounded-2xl border-border/70 bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-border hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <CardHeader className="gap-2 pb-2">
        <div className="flex items-start justify-between gap-3">
          <CardTitle
            role="heading"
            aria-level={3}
            className="text-balance text-lg font-semibold leading-snug tracking-tight [font-family:var(--font-display)]"
          >
            {project.name}
          </CardTitle>
          <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground sm:text-sm">
            <Star className="h-3.5 w-3.5" aria-hidden="true" />
            <span aria-label={`${project.stars} ${t.projects.totalStars}`}>{project.stars}</span>
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex-1 pb-2">
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.description || t.projects.noDescription}
        </p>
      </CardContent>

      <CardFooter className="justify-between gap-3 pt-3">
        {project.language ? (
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
            <span
              className={cn("h-2.5 w-2.5 rounded-full", LANGUAGE_COLORS[project.language] ?? "bg-muted-foreground")}
              aria-hidden="true"
            />
            {project.language}
          </span>
        ) : (
          <span />
        )}
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex cursor-pointer items-center gap-1 rounded-sm text-xs font-medium text-primary transition-colors hover:text-primary/80 sm:text-sm",
            FOCUS_RING
          )}
        >
          {t.projects.viewOnGithub}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </CardFooter>
    </Card>
  )
}
