import { Skeleton } from "@/components/ui/skeleton"

export default function BlogLoading() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto">
        <Skeleton className="h-9 w-48 mb-3" />
        <Skeleton className="h-5 w-72 mb-8" />
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <Skeleton className="h-11 w-full rounded-xl" />
          <Skeleton className="h-11 w-full sm:w-44 rounded-xl" />
        </div>
        <div className="grid gap-4 sm:gap-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-border p-6">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-48" />
                </div>
                <Skeleton className="h-5 w-16 shrink-0" />
              </div>
              <Skeleton className="h-4 w-full mb-1" />
              <Skeleton className="h-4 w-5/6 mb-3" />
              <div className="flex gap-2">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
