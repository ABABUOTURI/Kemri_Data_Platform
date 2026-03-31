import { TableSkeleton } from '@/components/skeletons/TableSkeleton'
import { ChartSkeleton } from '@/components/skeletons/ChartSkeleton'
import { DelayedSkeleton } from '@/components/skeletons/DelayedSkeleton'
import { Skeleton } from '@/components/ui/Skeleton'

export default function Loading() {
  return (
    <div className="space-y-4 p-6">
      <div className="flex flex-wrap gap-3">
        {Array.from({ length: 5 }).map((_, idx) => (
          <Skeleton key={idx} className="h-10 w-36" rounded="xl" />
        ))}
      </div>
      <DelayedSkeleton placeholder={<Skeleton className="h-[380px] w-full rounded-xl" />}>
        <TableSkeleton columns={7} rows={8} />
      </DelayedSkeleton>
      <div className="grid gap-4 lg:grid-cols-2">
        <ChartSkeleton />
        <ChartSkeleton />
      </div>
    </div>
  )
}
