export type Certificate = {
  id: number
  title: string
  issuer: string
  issuerUrl: string | null
  description: string | null
  credentialUrl: string | null
  imageUrl: string | null
  issuedAt: string | Date | null
  expiresAt: string | Date | null
  order: number
  createdAt: string | Date
  updatedAt: string | Date
}
