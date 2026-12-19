"use client"

import {
  SiGraphql,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTypescript,
} from "react-icons/si"
import type { ComponentType } from "react"

import type { Skill } from "./types"

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
  SiGraphql,
  SiMongodb,
  SiPostgresql,
}

export function SkillsGrid({ skills }: { skills: Skill[] }) {
  return (
    <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 sm:gap-4">
      {skills.map((skill) => {
        const Icon = iconMap[skill.icon]

        return (
          <li
            key={skill.id}
            className="flex min-w-0 items-center gap-3 rounded-2xl border border-border/70 bg-card p-4 text-sm text-card-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-border hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            {Icon && <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />}
            <span className="truncate font-medium">{skill.name}</span>
          </li>
        )
      })}
    </ul>
  )
}
