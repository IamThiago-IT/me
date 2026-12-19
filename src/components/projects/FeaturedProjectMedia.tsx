"use client"

import { FolderGit2 } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

import type { FeaturedProject } from "./types"

function normalizeImageUrl(url: string | null): string | null {
  if (!url) return null
  try {
    const parsed = new URL(url)
    if (parsed.hostname === "github.com" && parsed.pathname.includes("/blob/")) {
      const [repoPart, filePart] = parsed.pathname.split("/blob/")
      if (repoPart && filePart) {
        return `https://raw.githubusercontent.com${repoPart}/${filePart}`
      }
    }
    return url
  } catch {
    return url
  }
}

const backendSignals = [
  "backend",
  "api",
  "node",
  "node.js",
  "nodejs",
  "nestjs",
  "express",
  "fastapi",
  "django",
  "flask",
  "postgresql",
  "postgres",
  "prisma",
  "supabase",
  "sql",
  "python",
  "go",
  "rust",
  "java",
  "php",
  "c#",
  "server",
]

const frontendSignals = [
  "frontend",
  "react",
  "next.js",
  "nextjs",
  "vue",
  "svelte",
  "angular",
  "tailwind",
  "css",
  "html",
  "ui",
  "design",
]

function projectKind(project: FeaturedProject): "frontend" | "backend" {
  const haystack = `${project.name} ${project.description} ${project.tags.join(" ")}`.toLowerCase()
  const tokens = haystack.split(/[^a-z0-9+#.]+/).filter(Boolean)
  const hasBackend = backendSignals.some((signal) => tokens.includes(signal))
  const hasFrontend = frontendSignals.some((signal) => tokens.includes(signal))

  if (hasBackend && !hasFrontend) return "backend"
  return "frontend"
}

export function FeaturedProjectMedia({ project }: { project: FeaturedProject }) {
  const [imageFailed, setImageFailed] = useState(false)
  const normalizedUrl = normalizeImageUrl(project.imageUrl)
  const kind = projectKind(project)
  const tags = project.tags.join(", ")

  if (kind === "backend") {
    return (
      <div
        className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-border bg-[#0D1117] font-mono text-xs text-[#E6EDF3]"
        aria-label={`Terminal view for ${project.name}`}
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" aria-hidden="true" />
          <span className="ml-2 truncate text-[11px] text-white/50">{project.name}</span>
        </div>

        <div className="flex flex-1 flex-col gap-3 overflow-hidden p-5">
          <p className="terminal-line terminal-line-1">
            <span className="text-[#7EE787]" aria-hidden="true">
              $
            </span>{" "}
            <span className="text-white/70">project</span>{" "}
            <span className="terminal-name text-[#79C0FF]">{project.name}</span>
          </p>
          <p className="terminal-line terminal-line-2 line-clamp-3 whitespace-pre-wrap text-white/70">{project.description}</p>
          {tags && <p className="terminal-line terminal-line-3 mt-auto truncate text-white/45">{tags}</p>}
          <p className="terminal-line terminal-line-4 truncate text-white/35">{project.link}</p>
        </div>
      </div>
    )
  }

  if (normalizedUrl && !imageFailed) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-lg border border-border bg-muted">
        <Image
          src={normalizedUrl}
          alt={project.name}
          fill
          sizes="(max-width: 768px) 100vw, 58vw"
          className="object-cover"
          onError={() => setImageFailed(true)}
          unoptimized={false}
        />
      </div>
    )
  }

  return (
    <div
      className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-border bg-card p-5"
      aria-label={`Visual preview for ${project.name}`}
    >
      <div className="flex items-center justify-between border-b border-border pb-4">
        <span className="truncate text-sm font-semibold text-card-foreground [font-family:var(--font-display)]">
          {project.name}
        </span>
        <FolderGit2 className="h-4 w-4 shrink-0 text-primary" />
      </div>

      <div className="flex flex-1 flex-col justify-between py-5">
        <p className="line-clamp-3 max-w-[46ch] text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.slice(0, 5).map((tag) => (
            <span key={tag} className="rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
