"use client"

import { Star } from "lucide-react"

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

export function ProjectRow({ project }: { project: Project }) {
  const { t } = useI18n()

  return (
    <article className="grid gap-5 border-b border-border py-7 transition-colors hover:bg-accent/40 sm:py-9 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8">
      <div className="min-w-0">
        <h3 className="text-base font-semibold tracking-[-0.01em] sm:text-lg [font-family:var(--font-display)]">
          {project.name}
        </h3>
        <p className="mt-3 line-clamp-2 max-w-[72ch] text-sm leading-6 text-muted-foreground">
          {project.description || t.projects.noDescription}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground sm:text-sm">
          {project.language && (
            <span className="inline-flex items-center gap-1.5">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  LANGUAGE_COLORS[project.language] ?? "bg-gray-400"
                )}
              />
              {project.language}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Star className="h-3.5 w-3.5" />
            {project.stars}
          </span>
        </div>
      </div>

      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
      >
        {t.projects.viewOnGithub}
      </a>
    </article>
  )
}
