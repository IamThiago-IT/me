"use client"

import type React from "react"
import { useState, useEffect } from "react"

import { motion, AnimatePresence, MotionConfig } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { ExternalLink, Briefcase, GraduationCap, Calendar, ArrowUpDown } from "lucide-react"
import Link from "next/link"
import { useI18n } from "@/lib/i18n"
import { fetchTimelineEntries } from "@/lib/db/actions"

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

const CARD =
  "rounded-2xl border border-border/70 bg-card p-5 shadow-sm transition-all duration-200 hover:shadow-md motion-reduce:transition-none"

interface TimelineEntryProps {
  entry: {
    id: number
    type: string
    title: string
    company: string
    companyUrl: string
    period: string
    description: string
    skills: string[]
    projects: {
      id: number
      name: string
      description: string
      link: string
      timelineEntryId: number
      createdAt: Date
    }[]
    order: number
    createdAt: Date
  }
  index: number
}

const TimelineEntry: React.FC<TimelineEntryProps> = ({ entry, index }) => {
  const IconComponent = entry.type === "experience" ? Briefcase : GraduationCap
  const isExperience = entry.type === "experience"
  const { t } = useI18n()

  // Alternância: par à esquerda, ímpar à direita (em desktop)
  const isLeft = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="relative grid grid-cols-[1fr_40px_1fr] md:grid-cols-[1fr_48px_1fr] items-start gap-2 md:gap-4"
    >
      {/* Card esquerdo ou spacer */}
      <div className={`${isLeft ? "block" : "hidden md:block"} ${isLeft ? "" : "md:invisible"}`}>
        {isLeft && (
          <div className={CARD}>
            <EntryContent entry={entry} t={t} />
          </div>
        )}
      </div>

      {/* Linha central com ícone */}
      <div className="flex flex-col items-center">
        <div
          className={`w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center shadow-sm ring-4 ring-background z-10 ${
            isExperience ? "bg-primary" : "bg-muted-foreground"
          }`}
        >
          <IconComponent className="w-5 h-5 text-primary-foreground" aria-hidden="true" />
        </div>
        <div className="w-0.5 flex-1 bg-border" />
      </div>

      {/* Card direito ou spacer */}
      <div className={`${!isLeft ? "block" : "hidden md:block"} ${!isLeft ? "" : "md:invisible"}`}>
        {!isLeft && (
          <div className={CARD}>
            <EntryContent entry={entry} t={t} />
          </div>
        )}
      </div>
    </motion.div>
  )
}

// Mobile version - single column
const TimelineEntryMobile: React.FC<TimelineEntryProps> = ({ entry, index }) => {
  const IconComponent = entry.type === "experience" ? Briefcase : GraduationCap
  const isExperience = entry.type === "experience"
  const { t } = useI18n()

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="relative flex gap-3"
    >
      {/* Linha lateral */}
      <div className="flex flex-col items-center">
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center shadow-sm ring-4 ring-background z-10 shrink-0 ${
            isExperience ? "bg-primary" : "bg-muted-foreground"
          }`}
        >
          <IconComponent className="w-4 h-4 text-primary-foreground" aria-hidden="true" />
        </div>
        <div className="w-0.5 flex-1 bg-border" />
      </div>

      {/* Card */}
      <div className={`flex-1 pb-6 mb-1 ${CARD}`}>
        <EntryContent entry={entry} t={t} />
      </div>
    </motion.div>
  )
}

interface EntryContentProps {
  entry: TimelineEntryProps["entry"]
  t: ReturnType<typeof useI18n>["t"]
}

const EntryContent: React.FC<EntryContentProps> = ({ entry, t }) => {
  return (
    <>
      {/* Period badge */}
      <div className="flex items-center gap-1.5 mb-2">
        <Calendar className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
        <span className="text-xs font-medium text-muted-foreground">{entry.period}</span>
      </div>

      {/* Title */}
      <h3 className="text-base font-semibold leading-tight tracking-tight text-card-foreground mb-1">{entry.title}</h3>

      {/* Company */}
      <Link
        href={entry.companyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex rounded-sm text-sm font-medium text-primary transition-colors hover:underline underline-offset-4 ${FOCUS_RING}`}
      >
        {entry.company}
      </Link>

      {/* Description */}
      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{entry.description}</p>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mt-3">
        {entry.skills.map((skill) => (
          <Badge key={skill} variant="outline" className="rounded-full border-border px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {skill}
          </Badge>
        ))}
      </div>

      {/* Projects */}
      {entry.projects.length > 0 && (
        <div className="mt-3 pt-3 border-t border-border">
          {entry.projects.map((project) => (
            <div key={project.id} className="flex items-start gap-2 py-1.5">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-card-foreground">{project.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{project.description}</p>
              </div>
              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.timeline.viewProject}
                className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-primary transition-colors hover:bg-accent hover:text-primary ${FOCUS_RING}`}
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default function TimelineSection() {
  const [isReversed, setIsReversed] = useState(false)
  const [filterType, setFilterType] = useState<"all" | "education" | "experience">("all")
  const [entries, setEntries] = useState<TimelineEntryProps["entry"][]>([])
  const [loading, setLoading] = useState(true)
  const { t } = useI18n()

  useEffect(() => {
    fetchTimelineEntries().then((data) => {
      setEntries(data)
      setLoading(false)
    })
  }, [])

  const sortedEntries = [...entries].sort((a, b) => {
    const parseDate = (period: string): number => {
      const [start, end] = period.split(" - ").map((date: string) => date.trim())
      const dateStr = end || start
      return Date.parse(dateStr) || new Date(`${dateStr} 01`).getTime()
    }
    return parseDate(b.period) - parseDate(a.period)
  })

  const filteredEntries = filterType === "all" ? sortedEntries : sortedEntries.filter((entry) => entry.type === filterType)
  const displayedEntries = isReversed ? [...filteredEntries].reverse() : filteredEntries

  const filterButtons: { key: "all" | "education" | "experience"; label: string }[] = [
    { key: "all", label: t.timeline.all },
    { key: "education", label: t.timeline.education },
    { key: "experience", label: t.timeline.work },
  ]

  if (loading) {
    return (
      <section role="status" aria-label={t.timeline.title}>
        <h2 className="text-3xl font-semibold tracking-tight text-center mb-6 [font-family:var(--font-display)]">{t.timeline.title}</h2>
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="rounded-2xl border border-border p-5">
              <Skeleton className="h-3 w-24 mb-2" />
              <Skeleton className="h-5 w-1/3 mb-2" />
              <Skeleton className="h-4 w-1/4 mb-3" />
              <Skeleton className="h-4 w-full mb-1" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          ))}
        </div>
      </section>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <section>
        <h2 className="text-3xl font-semibold tracking-tight text-center text-foreground mb-2 [font-family:var(--font-display)]">{t.timeline.title}</h2>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 mb-6 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Briefcase className="w-3 h-3 text-primary" aria-hidden="true" />
            {t.timeline.work}
          </span>
          <span className="flex items-center gap-1.5">
            <GraduationCap className="w-3 h-3 text-muted-foreground" aria-hidden="true" />
            {t.timeline.education}
          </span>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8" role="group" aria-label={t.timeline.title}>
          <button
            type="button"
            onClick={() => setIsReversed(!isReversed)}
            aria-pressed={isReversed}
            className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-sm transition-colors hover:bg-secondary ${FOCUS_RING}`}
          >
            <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
            {isReversed ? t.timeline.mostRecent : t.timeline.oldest}
          </button>
          <div className="w-px h-6 bg-border mx-1" aria-hidden="true" />
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setFilterType(btn.key)}
              aria-pressed={filterType === btn.key}
              className={`min-h-9 cursor-pointer rounded-full px-3 py-1.5 text-sm transition-all duration-200 motion-reduce:transition-none ${FOCUS_RING} ${
                filterType === btn.key
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Desktop timeline (alternating) */}
        <div className="hidden md:block max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div key={`${filterType}-${isReversed}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {displayedEntries.map((entry, index) => (
                <TimelineEntry key={entry.id} entry={entry} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile timeline (single column) */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div key={`${filterType}-${isReversed}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {displayedEntries.map((entry, index) => (
                <TimelineEntryMobile key={entry.id} entry={entry} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  )
}
