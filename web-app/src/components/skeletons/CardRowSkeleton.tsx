import { Skeleton } from '@/components/ui/Skeleton'

export function CardRowSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div key={idx} className="rounded-xl border border-border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-6 w-14" />
          </div>
          <Skeleton className="mt-3 h-4 w-20" />
        </div>
      ))}
    </div>
  )
}
