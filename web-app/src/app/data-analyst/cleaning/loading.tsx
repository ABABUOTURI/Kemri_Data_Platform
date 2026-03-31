import { TableSkeleton } from '@/components/skeletons/TableSkeleton'
import { DelayedSkeleton } from '@/components/skeletons/DelayedSkeleton'
import { Skeleton } from '@/components/ui/Skeleton'

export default function Loading() {
  return (
    <div className="space-y-4 p-6">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-40" rounded="xl" />
        <Skeleton className="h-10 w-28" rounded="xl" />
        <Skeleton className="h-10 w-28" rounded="xl" />
      </div>
      <DelayedSkeleton placeholder={<Skeleton className="h-[420px] w-full rounded-xl" />}>
        <TableSkeleton columns={8} rows={10} />
      </DelayedSkeleton>
    </div>
  )
}
