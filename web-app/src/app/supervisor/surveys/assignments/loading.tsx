import { TableSkeleton } from '@/components/skeletons/TableSkeleton'
import { DelayedSkeleton } from '@/components/skeletons/DelayedSkeleton'
import { Skeleton } from '@/components/ui/Skeleton'

export default function Loading() {
  return (
    <div className="p-6">
      <div className="mb-4 flex flex-wrap gap-3">
        {Array.from({ length: 4 }).map((_, idx) => (
          <Skeleton key={idx} className="h-10 w-36" rounded="xl" />
        ))}
      </div>
      <DelayedSkeleton
        placeholder={<Skeleton className="h-[360px] w-full rounded-xl" />}
        delayMs={350}
      >
        <TableSkeleton columns={7} rows={8} />
      </DelayedSkeleton>
    </div>
  )
}
