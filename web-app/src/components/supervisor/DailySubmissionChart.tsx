'use client'

import { Card } from '@/components/ui/card'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

type DailySubmissionChartProps = {
  data: { day: string; responses: number }[]
  loading?: boolean
}

export function DailySubmissionChart({ data, loading }: DailySubmissionChartProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2">
        <p className="text-sm font-semibold text-slate-900">Daily Submissions</p>
        <p className="text-xs text-slate-500">Responses submitted per day</p>
      </div>
      {loading ? (
        <div className="h-52 w-full animate-pulse rounded-xl bg-slate-100" />
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="responses" stroke="#16a34a" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Card>
  )
}
