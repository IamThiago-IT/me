"use client"

import { ArrowLeft, Award } from "lucide-react"
import Link from "next/link"

import { CertificateGallery } from "@/components/about/CertificateGallery"
import { useCertificates } from "@/components/about/useCertificates"
import { MetadataSetter } from "@/components/MetadataSetter"
import { Skeleton } from "@/components/ui/skeleton"
import { useI18n } from "@/lib/i18n"

export default function CertificatesPage() {
  const { t } = useI18n()
  const { certificates, loading, error } = useCertificates()

  return (
    <div className="mx-auto w-full max-w-4xl">
      <MetadataSetter title={t.about.certificates} />

      <nav aria-label={t.about.backToAbout}>
        <Link
          href="/about"
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-2 text-sm text-muted-foreground transition-colors duration-200 hover:bg-accent/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span>{t.about.backToAbout}</span>
        </Link>
      </nav>

      <header className="mt-6 max-w-3xl border-b border-border pb-6 sm:mt-8 sm:pb-8">
        <h1 className="flex items-start gap-2.5 text-balance text-3xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-4xl [font-family:var(--font-display)]">
          <Award aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-primary sm:h-7 sm:w-7" />
          <span>{t.about.certificates}</span>
        </h1>
        <p className="mt-3 max-w-[62ch] text-sm leading-6 text-muted-foreground">{t.about.certificatesDescription}</p>
      </header>

      <section aria-labelledby="certificates-list-title" aria-busy={loading} className="pt-6 sm:pt-8">
        <h2 id="certificates-list-title" className="sr-only">
          {t.about.certificates}
        </h2>

        {error && (
          <p role="alert" className="mb-8 border-y border-border py-4 text-sm leading-6 text-destructive">
            Não foi possível carregar todos os certificados. A seleção disponível continua abaixo.
          </p>
        )}

        {loading ? (
          <div role="status" aria-label="Carregando certificados" className="space-y-6 border-t border-border pt-8">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="space-y-3 border-b border-border pb-8">
                <Skeleton className="h-6 w-2/5 max-w-72" />
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ))}
          </div>
        ) : certificates.length === 0 ? (
          <p className="border-t border-border py-10 text-sm leading-6 text-muted-foreground">
            Nenhum certificado cadastrado ainda.
          </p>
        ) : (
          <CertificateGallery certificates={certificates} />
        )}
      </section>
    </div>
  )
}
