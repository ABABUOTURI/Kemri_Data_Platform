import { ChartSkeleton } from '@/components/skeletons/ChartSkeleton'
import { Skeleton } from '@/components/ui/Skeleton'

export default function Loading() {
  return (
    <div className="space-y-4 p-6">
      <div className="flex flex-wrap gap-3">
        <Skeleton className="h-10 w-44" rounded="xl" />
        <Skeleton className="h-10 w-32" rounded="xl" />
        <Skeleton className="h-10 w-32" rounded="xl" />
      </div>
      <ChartSkeleton />
    </div>
  )
}
