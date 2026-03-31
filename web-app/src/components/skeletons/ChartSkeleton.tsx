import { Skeleton } from '@/components/ui/Skeleton'

export function ChartSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-white p-4 shadow-sm">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="mt-4 h-48 w-full" rounded="xl" />
    </div>
  )
}
