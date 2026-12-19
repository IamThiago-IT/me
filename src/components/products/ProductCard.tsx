"use client"

import Link from "next/link"

import { useI18n } from "@/lib/i18n"

import type { Product } from "./types"

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"

export function ProductCard({ product }: { product: Product }) {
  const { t } = useI18n()

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-200 hover:shadow-md motion-reduce:transition-none">
      {product.imageUrl ? (
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border/70 bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="flex aspect-[4/3] w-full items-center justify-center border-b border-border/70 bg-muted px-6">
          <span className="line-clamp-3 text-center text-sm font-semibold text-muted-foreground [font-family:var(--font-display)]">
            {product.name}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-tight tracking-tight text-card-foreground">{product.name}</h3>
          <span className="shrink-0 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-semibold tabular-nums text-foreground">
            {product.price}
          </span>
        </div>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

        {product.link && (
          <Link
            href={product.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-4 inline-flex w-fit items-center rounded-full border border-border px-3.5 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-accent hover:text-primary ${FOCUS_RING}`}
          >
            {t.products.viewProduct}
          </Link>
        )}
      </div>
    </article>
  )
}
