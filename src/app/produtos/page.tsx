"use client"

import { useEffect, useState } from "react"

import { Package } from "lucide-react"

import { MetadataSetter } from "@/components/MetadataSetter"
import { ProductCard } from "@/components/products/ProductCard"
import type { Product } from "@/components/products/types"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { fetchProducts } from "@/lib/db/actions"
import { useI18n } from "@/lib/i18n"

export default function Produtos() {
  const { t } = useI18n()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadProducts = async () => {
    setLoading(true)
    try {
      const data = await fetchProducts()
      setProducts(data)
      setError(null)
    } catch {
      setError(t.products.loadError)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadProducts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="w-full">
      <MetadataSetter title={t.products.title} />
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 max-w-3xl sm:mb-12">
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-[-0.035em] sm:text-5xl [font-family:var(--font-display)]">
            {t.products.title}
          </h1>
          <p className="mt-4 max-w-[62ch] text-sm leading-7 text-muted-foreground sm:text-base">{t.products.description}</p>
        </header>

        {error ? (
          <div className="rounded-2xl border border-border py-10 text-center sm:py-14" role="alert">
            <p className="text-sm text-destructive sm:text-base">{error}</p>
            <Button variant="outline" size="sm" onClick={loadProducts} className="mt-4">
              {t.products.retry}
            </Button>
          </div>
        ) : loading ? (
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="overflow-hidden rounded-2xl border border-border">
                <Skeleton className="aspect-[4/3] w-full rounded-none" />
                <div className="space-y-3 p-5">
                  <Skeleton className="h-5 w-1/2" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-4/5" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border py-14 text-center" role="status">
            <Package className="mx-auto mb-3 h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <p className="text-sm text-muted-foreground sm:text-base">{t.products.empty}</p>
          </div>
        )}
      </div>
    </div>
  )
}
