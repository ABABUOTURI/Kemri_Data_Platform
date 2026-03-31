import { ChartSkeleton } from '@/components/skeletons/ChartSkeleton'
import { Skeleton } from '@/components/ui/Skeleton'

export default function Loading() {
  return (
    <div className="space-y-4 p-6">
      <div className="grid gap-3 lg:grid-cols-[1fr_2fr_1fr]">
        <Skeleton className="h-64 w-full" rounded="xl" />
        <ChartSkeleton />
        <Skeleton className="h-64 w-full" rounded="xl" />
      </div>
    </div>
  )
}
