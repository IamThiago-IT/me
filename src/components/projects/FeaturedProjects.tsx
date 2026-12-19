"use client"

import { useEffect, useState } from "react"

import { fetchFeaturedProjects } from "@/lib/db/actions"
import { useI18n } from "@/lib/i18n"

import { FeaturedProjectMedia } from "./FeaturedProjectMedia"
import type { FeaturedProject } from "./types"

export function FeaturedProjects() {
  const { t } = useI18n()
  const [featuredProjects, setFeaturedProjects] = useState<FeaturedProject[]>([])
  const [featuredLoading, setFeaturedLoading] = useState(true)

  useEffect(() => {
    let active = true

    fetchFeaturedProjects().then((data) => {
      if (!active) return
      setFeaturedProjects(data)
      setFeaturedLoading(false)
    })

    return () => {
      active = false
    }
  }, [])

  const project = featuredProjects[0]

  if (featuredLoading || !project) return null

  return (
    <section
      aria-labelledby="featured-project-title"
      className="mb-12 grid gap-8 border-b border-border pb-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:gap-10"
    >
      <FeaturedProjectMedia project={project} />

      <div className="flex flex-col justify-center">
        <h2
          id="featured-project-title"
          className="text-balance text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-4xl [font-family:var(--font-display)]"
        >
          {project.name}
        </h2>
        <p className="mt-5 max-w-[58ch] text-sm leading-7 text-muted-foreground sm:text-base">
          {project.description}
        </p>

        {project.tags.length > 0 && (
          <p className="mt-5 text-sm text-muted-foreground">{project.tags.join(", ")}</p>
        )}

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex w-fit items-center text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          {t.projects.viewProject}
        </a>
      </div>
    </section>
  )
}
