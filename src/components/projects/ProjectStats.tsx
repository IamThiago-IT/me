"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Code2, FolderGit2, Star } from "lucide-react"
import { useI18n } from "@/lib/i18n"

export function ProjectStats({
  projectCount,
  totalStars,
  languageCount,
}: {
  projectCount: number
  totalStars: number
  languageCount: number
}) {
  const { t } = useI18n()

  const stats = [
    {
      label: t.projects.totalProjects,
      value: projectCount,
      icon: FolderGit2,
      className: "from-blue-50 to-blue-100/50 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400",
    },
    {
      label: t.projects.totalStars,
      value: totalStars,
      icon: Star,
      className: "from-yellow-50 to-yellow-100/50 dark:from-yellow-950 dark:to-yellow-900 border-yellow-200 dark:border-yellow-800 text-yellow-600 dark:text-yellow-400",
    },
    {
      label: t.projects.totalLanguages,
      value: languageCount,
      icon: Code2,
      className: "from-green-50 to-green-100/50 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800 text-green-600 dark:text-green-400",
    },
  ]

  return (
    <div className="mb-8 grid grid-cols-1 gap-3 sm:mb-10 sm:grid-cols-3 sm:gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className={`border bg-gradient-to-br ${stat.className}`}>
          <CardContent className="flex items-center gap-3 p-4 sm:gap-4 sm:p-5">
            <div className="shrink-0 rounded-lg bg-white/70 p-2.5 dark:bg-white/10 sm:p-3">
              <stat.icon className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0">
              <div className="text-2xl font-bold sm:text-3xl">{stat.value}</div>
              <p className="truncate text-xs opacity-80 sm:text-sm">{stat.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
