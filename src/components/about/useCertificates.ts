import { useEffect, useState } from "react"

import { fetchCertificates } from "@/lib/db/actions"

import type { Certificate } from "./Certificate"

function previewCertificate(id: number, title: string, issuer: string): Certificate {
  return {
    id,
    title,
    issuer,
    issuerUrl: null,
    description: null,
    credentialUrl: null,
    imageUrl: null,
    issuedAt: null,
    expiresAt: null,
    order: Number.MAX_SAFE_INTEGER,
    createdAt: new Date(0),
    updatedAt: new Date(0),
  }
}

const GITHUB_FOUNDATIONS_PREVIEW: Certificate = previewCertificate(-1, "GitHub Foundations", "GitHub")

const AWS_SOLUTIONS_ARCHITECT_PREVIEW: Certificate = previewCertificate(-2, "AWS Certified Solutions Architect", "AWS")

const MONGODB_ASSOCIATE_DEVELOPER_PREVIEW: Certificate = previewCertificate(-3, "MongoDB Associate Developer", "MongoDB")

const PREVIEW_CERTIFICATES: Certificate[] = [
  GITHUB_FOUNDATIONS_PREVIEW,
  AWS_SOLUTIONS_ARCHITECT_PREVIEW,
  MONGODB_ASSOCIATE_DEVELOPER_PREVIEW,
]

function certificateKey(certificate: Certificate): string {
  const issuedAt = certificate.issuedAt ? new Date(certificate.issuedAt).toISOString().slice(0, 10) : ""

  return [
    certificate.title.trim().toLowerCase(),
    certificate.issuer.trim().toLowerCase(),
    certificate.credentialUrl?.trim().toLowerCase() ?? "",
    issuedAt,
  ].join("|")
}

export function dedupeCertificates(certificates: Certificate[]): Certificate[] {
  const seen = new Set<string>()

  return certificates.filter((certificate) => {
    const key = certificateKey(certificate)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function mergeCertificates(certificates: Certificate[]): Certificate[] {
  const missingPreviews = PREVIEW_CERTIFICATES.filter(
    (preview) =>
      !certificates.some(
        (certificate) =>
          certificate.title.trim().toLowerCase() === preview.title.trim().toLowerCase() &&
          certificate.issuer.trim().toLowerCase() === preview.issuer.trim().toLowerCase()
      )
  )

  return dedupeCertificates([...certificates, ...missingPreviews])
}

export function useCertificates() {
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true

    fetchCertificates()
      .then((data) => {
        if (!active) return
        setCertificates(mergeCertificates(data as Certificate[]))
        setError(false)
      })
      .catch(() => {
        if (!active) return
        setCertificates(mergeCertificates([]))
        setError(true)
      })
      .finally(() => {
        if (!active) return
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return { certificates, loading, error }
}
