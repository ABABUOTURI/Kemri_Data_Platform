import { Card } from '@/components/ui/card'

type FieldStaffActivityProps = {
  items: { message: string; time: string }[]
  loading?: boolean
}

export function FieldStaffActivity({ items, loading }: FieldStaffActivityProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3">
        <p className="text-sm font-semibold text-slate-900">Field Staff Activity</p>
        <p className="text-xs text-slate-500">Recent department activity feed</p>
      </div>
      {loading ? (
        <div className="space-y-3">
          <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
          <div className="h-4 w-4/5 animate-pulse rounded bg-slate-100" />
          <div className="h-4 w-3/5 animate-pulse rounded bg-slate-100" />
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={`${item.message}-${index}`} className="flex items-start justify-between">
              <p className="text-sm text-slate-700">{item.message}</p>
              <span className="text-xs text-slate-400">{item.time}</span>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
