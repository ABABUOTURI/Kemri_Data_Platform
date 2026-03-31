import { Skeleton } from '@/components/ui/Skeleton'

type TableSkeletonProps = {
  rows?: number
  columns?: number
}

export function TableSkeleton({ rows = 8, columns = 6 }: TableSkeletonProps) {
  return (
    <div className="rounded-xl border border-border bg-white p-4 shadow-sm">
      <div className="space-y-3">
        <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
          {Array.from({ length: columns }).map((_, idx) => (
            <Skeleton key={`head-${idx}`} className="h-4" />
          ))}
        </div>
        <div className="space-y-2">
          {Array.from({ length: rows }).map((_, row) => (
            <div
              key={`row-${row}`}
              className="grid gap-3"
              style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: columns }).map((_, col) => (
                <Skeleton key={`cell-${row}-${col}`} className="h-4" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
