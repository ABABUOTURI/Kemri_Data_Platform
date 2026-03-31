import { Skeleton } from '@/components/ui/Skeleton'

export function CardSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-white p-4 shadow-sm">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="mt-3 h-3 w-2/3" />
      <div className="mt-5 flex gap-2">
        <Skeleton className="h-9 w-24" rounded="xl" />
        <Skeleton className="h-9 w-20" rounded="xl" />
      </div>
    </div>
  )
}
