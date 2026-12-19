import { useEffect, useState } from "react"

import { fetchLanguages, fetchSkills } from "@/lib/db/actions"

import type { AboutLanguage, Skill } from "./types"

export function useAboutData() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [langs, setLangs] = useState<AboutLanguage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true

    Promise.allSettled([fetchSkills(), fetchLanguages()]).then(([skillsResult, languagesResult]) => {
      if (!active) return

      setSkills(skillsResult.status === "fulfilled" ? skillsResult.value : [])
      setLangs(languagesResult.status === "fulfilled" ? languagesResult.value : [])
      setError(skillsResult.status === "rejected" || languagesResult.status === "rejected")
      setLoading(false)
    })

    return () => {
      active = false
    }
  }, [])

  return { skills, langs, loading, error }
}
