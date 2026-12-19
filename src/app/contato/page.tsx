"use client"

import { ChevronRight, FileText, Mail } from "lucide-react"
import Link from "next/link"
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaTiktok, FaTwitter } from "react-icons/fa"
import { FaThreads } from "react-icons/fa6"

import { MetadataSetter } from "@/components/MetadataSetter"
import { useI18n } from "@/lib/i18n"

const socialLinks = [
  { icon: FaLinkedin, label: "LinkedIn", href: "https://linkedin.com/in/IamThiago-IT" },
  { icon: FaGithub, label: "GitHub", href: "https://github.com/IamThiago-IT" },
  { icon: FaTwitter, label: "Twitter", href: "https://twitter.com/IamThiago-IT" },
  { icon: FaTiktok, label: "TikTok", href: "https://www.tiktok.com/@IamThiago-IT" },
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/IamThiago-IT" },
  { icon: FaFacebook, label: "Facebook", href: "https://www.facebook.com/IamThiago-IT" },
  { icon: FaThreads, label: "Threads", href: "https://www.threads.net/@IamThiago-IT" },
]

const linkClassName =
  "group flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 py-3 transition-colors duration-200 hover:bg-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export default function Contato() {
  const { t } = useI18n()

  return (
    <div className="mx-auto w-full max-w-4xl">
      <MetadataSetter title={t.contact.title} />

      <header className="max-w-3xl border-b border-border pb-10 sm:pb-12">
        <h1 className="text-balance text-4xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-5xl">
          {t.contact.title}
        </h1>
        <p className="mt-4 max-w-[62ch] text-base leading-7 text-muted-foreground">{t.contact.description}</p>
      </header>

      <section aria-labelledby="primary-contact-title" className="py-10 sm:py-12">
        <h2 id="primary-contact-title" className="sr-only">
          {t.contact.title}
        </h2>

        <div className="grid gap-4 lg:grid-cols-2">
          <a
            href="mailto:thiagodossantos315@gmail.com"
            className="group flex min-h-32 flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors duration-200 hover:border-primary/50 hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-6"
          >
            <Mail aria-hidden="true" className="h-5 w-5 text-primary" />
            <div className="mt-8">
              <span className="block font-semibold tracking-[-0.01em] text-foreground">Email</span>
              <span className="mt-1 block break-all text-sm leading-6 text-muted-foreground">thiagodossantos315@gmail.com</span>
            </div>
          </a>

          <Link
            href="/contato/proposta"
            className="group flex min-h-32 flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors duration-200 hover:border-primary/50 hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-6"
          >
            <FileText aria-hidden="true" className="h-5 w-5 text-primary" />
            <div className="mt-8">
              <span className="block font-semibold tracking-[-0.01em] text-foreground">{t.contact.proposalCta.title}</span>
              <span className="mt-1 block text-sm leading-6 text-muted-foreground">{t.contact.proposalCta.description}</span>
            </div>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
              {t.contact.proposalCta.title}
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="social-title" className="border-t border-border pt-8 sm:pt-10">
        <h2 id="social-title" className="text-lg font-semibold tracking-[-0.02em] text-foreground">{t.contact.socialTitle}</h2>

        <ul className="mt-3 list-none divide-y divide-border border-y border-border">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
                <link.icon aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
                <span className="flex-1 text-sm font-medium text-foreground">{link.label}</span>
                <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
