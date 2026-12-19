import type { Project, SortOption } from "@/components/projects/types"

export function filterProjects(
  projects: Project[],
  searchTerm: string,
  sortBy: SortOption,
  languageFilter: string
): Project[] {
  let filtered = [...projects]

  if (searchTerm) {
    const term = searchTerm.toLowerCase()
    filtered = filtered.filter(
      (project) =>
        project.name.toLowerCase().includes(term) ||
        (project.description ?? "").toLowerCase().includes(term)
    )
  }

  if (languageFilter !== "all") {
    filtered = filtered.filter((project) => project.language === languageFilter)
  }

  switch (sortBy) {
    case "name":
      filtered.sort((a, b) => a.name.localeCompare(b.name))
      break
    case "stars":
    case "updated":
      filtered.sort((a, b) => b.stars - a.stars)
      break
  }

  return filtered
}
