'use client'

import { Card } from '@/components/ui/card'
import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from 'recharts'

type ReviewChartProps = {
  data: { name: string; value: number }[]
  loading?: boolean
}

const COLORS = ['#f59e0b', '#22c55e', '#ef4444']

export function ReviewChart({ data, loading }: ReviewChartProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2">
        <p className="text-sm font-semibold text-slate-900">Review Status</p>
        <p className="text-xs text-slate-500">Pending vs completed reviews</p>
      </div>
      {loading ? (
        <div className="h-40 w-full animate-pulse rounded-xl bg-slate-100" />
      ) : (
        <div className="space-y-3">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Tooltip />
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                outerRadius={80}
              >
                {data.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            {data.map((entry, index) => (
              <div key={entry.name} className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span>{entry.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  )
}
