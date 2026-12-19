export type Project = {
  id: number
  name: string
  description: string | null
  url: string
  stars: number
  language: string | null
}

export type SortOption = "stars" | "name" | "updated"

export type FeaturedProject = {
  id: number
  name: string
  description: string
  link: string
  imageUrl: string | null
  tags: string[]
  order: number
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}
