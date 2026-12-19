"use client"

import { Calendar, ExternalLink, Globe2 } from "lucide-react"
import Link from "next/link"

import type { Certificate } from "./Certificate"

export function CertificateList({ certificates }: { certificates: Certificate[] }) {
  return (
    <ol className="list-none border-t border-border">
      {certificates.map((certificate) => (
        <li key={certificate.id} className="border-b border-border py-8 sm:py-10">
          <article className="grid gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-8">
            <div className="min-w-0">
              <h2 className="max-w-[60ch] text-balance text-lg font-semibold tracking-[-0.015em] text-foreground sm:text-xl [font-family:var(--font-display)]">
                {certificate.title}
              </h2>

              <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                <Globe2 aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span className="min-w-0 break-words">{certificate.issuer}</span>
              </p>

              {certificate.issuedAt && (
                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <time dateTime={new Date(certificate.issuedAt).toISOString()}>
                    {new Date(certificate.issuedAt).toLocaleDateString("pt-BR")}
                  </time>
                </p>
              )}

              {certificate.description && (
                <p className="mt-4 max-w-[72ch] text-sm leading-7 text-muted-foreground">{certificate.description}</p>
              )}
            </div>

            {certificate.credentialUrl && (
              <Link
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-fit shrink-0 cursor-pointer items-center gap-2 rounded-md px-2 text-sm font-medium text-primary transition-colors duration-200 hover:bg-accent/50 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
                <span>Credencial</span>
              </Link>
            )}
          </article>
        </li>
      ))}
    </ol>
  )
}
