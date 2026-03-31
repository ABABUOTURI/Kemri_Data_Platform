import { Skeleton } from '@/components/ui/Skeleton'

export function FormSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
      <Skeleton className="h-5 w-40" />
      <div className="mt-6 space-y-4">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div key={idx} className="space-y-2">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-11 w-full" />
          </div>
        ))}
      </div>
      <div className="mt-6 flex gap-3">
        <Skeleton className="h-10 w-28" rounded="xl" />
        <Skeleton className="h-10 w-32" rounded="xl" />
      </div>
    </div>
  )
}
