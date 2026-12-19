"use client"

import { Calendar, Cloud, ExternalLink, Globe2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { SiGithub, SiHashicorp, SiMongodb } from "react-icons/si"

import type { Certificate } from "./Certificate"

function CertificateIssuerIcon({ issuer }: { issuer: string }) {
  const normalized = issuer.trim().toLowerCase()

  if (normalized === "aws" || normalized.includes("amazon")) {
    return <Cloud aria-hidden="true" className="h-4 w-4 shrink-0" />
  }

  if (normalized.includes("hashicorp")) {
    return <SiHashicorp aria-hidden="true" className="h-4 w-4 shrink-0" />
  }

  if (normalized.includes("mongodb")) {
    return <SiMongodb aria-hidden="true" className="h-4 w-4 shrink-0" />
  }

  if (normalized === "github" || normalized.includes("github")) {
    return <SiGithub aria-hidden="true" className="h-4 w-4 shrink-0" />
  }

  return <Globe2 aria-hidden="true" className="h-4 w-4 shrink-0" />
}

export function CertificateGallery({ certificates }: { certificates: Certificate[] }) {
  return (
    <ol className="grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
      {certificates.map((certificate) => (
        <li key={certificate.id} className="min-w-0">
          <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground transition-colors duration-200 hover:border-primary/50">
            <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-muted">
              {certificate.imageUrl ? (
                <Image
                  src={certificate.imageUrl}
                  alt={certificate.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-primary">
                    <CertificateIssuerIcon issuer={certificate.issuer} />
                  </div>
                  <p className="max-w-[28ch] text-sm font-medium text-muted-foreground">{certificate.issuer}</p>
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-3 sm:p-4">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <CertificateIssuerIcon issuer={certificate.issuer} />
                <span className="truncate">{certificate.issuer}</span>
              </div>

              <h2 className="text-balance text-sm font-semibold leading-snug tracking-[-0.01em] text-foreground sm:text-base [font-family:var(--font-display)]">
                {certificate.title}
              </h2>

              {certificate.issuedAt && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <time dateTime={new Date(certificate.issuedAt).toISOString()}>
                    {new Date(certificate.issuedAt).toLocaleDateString("pt-BR")}
                  </time>
                </p>
              )}

              {certificate.description && (
                <p className="mt-2 line-clamp-2 max-w-[68ch] text-xs leading-5 text-muted-foreground">
                  {certificate.description}
                </p>
              )}

              {certificate.credentialUrl && (
                <Link
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 rounded-md border border-border px-2.5 text-xs font-medium text-primary transition-colors duration-200 hover:border-primary/60 hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <ExternalLink aria-hidden="true" className="h-4 w-4" />
                  <span>Ver credencial</span>
                </Link>
              )}
            </div>
          </article>
        </li>
      ))}
    </ol>
  )
}
