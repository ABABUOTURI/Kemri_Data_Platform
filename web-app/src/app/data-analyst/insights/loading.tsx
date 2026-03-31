import { ChartSkeleton } from '@/components/skeletons/ChartSkeleton'
import { Skeleton } from '@/components/ui/Skeleton'

export default function Loading() {
  return (
    <div className="space-y-4 p-6">
      <div className="flex flex-wrap gap-3">
        {Array.from({ length: 4 }).map((_, idx) => (
          <Skeleton key={idx} className="h-10 w-32" rounded="xl" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>
    </div>
  )
}
