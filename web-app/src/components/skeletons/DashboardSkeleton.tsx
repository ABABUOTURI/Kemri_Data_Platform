import { Skeleton } from '@/components/ui/Skeleton'

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 p-6">
      <div className="grid gap-4 xl:grid-cols-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="rounded-xl border border-border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-6 w-16" />
            </div>
            <Skeleton className="mt-3 h-4 w-24" />
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-xl border border-border bg-white p-4 shadow-sm">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-4 h-56 w-full" rounded="xl" />
        </div>
        <div className="rounded-xl border border-border bg-white p-4 shadow-sm">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-4 h-56 w-full" rounded="xl" />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-xl border border-border bg-white p-4 shadow-sm">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-4 h-56 w-full" rounded="xl" />
        </div>
        <div className="rounded-xl border border-border bg-white p-4 shadow-sm">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="mt-4 h-56 w-full" rounded="xl" />
        </div>
      </div>
    </div>
  )
}
