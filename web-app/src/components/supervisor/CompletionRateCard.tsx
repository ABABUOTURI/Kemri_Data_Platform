import { Card } from '@/components/ui/card'

type CompletionRateCardProps = {
  rate: number
  loading?: boolean
}

export function CompletionRateCard({ rate, loading }: CompletionRateCardProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2">
        <p className="text-sm font-semibold text-slate-900">Completion Rate</p>
        <p className="text-xs text-slate-500">Overall survey completion</p>
      </div>
      {loading ? (
        <div className="h-20 w-full animate-pulse rounded-xl bg-slate-100" />
      ) : (
        <div>
          <p className="text-2xl font-semibold text-slate-900">{rate}% Completed</p>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
            <div className="h-2 rounded-full bg-primary" style={{ width: `${rate}%` }} />
          </div>
        </div>
      )}
    </Card>
  )
}
