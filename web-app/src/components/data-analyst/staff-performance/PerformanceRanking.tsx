'use client'

import { Card } from '@/components/ui/card'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { StaffRecord } from '@/components/data-analyst/staff-performance/StaffTable'

type PerformanceRankingProps = {
  data: StaffRecord[]
}

export function PerformanceRanking({ data }: PerformanceRankingProps) {
  const topTen = [...data]
    .sort((a, b) => b.responses_submitted - a.responses_submitted)
    .slice(0, 10)

  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Top 10 Ranking</p>
      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={topTen} layout="vertical">
            <XAxis
              type="number"
              tickLine={false}
              axisLine
              tick={{ fill: '#64748b', fontSize: 12 }}
              stroke="#cbd5f5"
            />
            <YAxis
              type="category"
              dataKey="name"
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
              width={80}
            />
            <Tooltip />
            <Bar dataKey="responses_submitted" fill="#0ea5e9" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
