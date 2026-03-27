'use client'

import { Card } from '@/components/ui/card'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { month: 'Jan', rating: 3.2 },
  { month: 'Feb', rating: 3.5 },
  { month: 'Mar', rating: 3.8 },
  { month: 'Apr', rating: 3.6 },
  { month: 'May', rating: 3.9 },
  { month: 'Jun', rating: 4.1 },
]

export function PerformanceTrend() {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Performance Trend</p>
      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine
              tick={{ fill: '#64748b', fontSize: 12 }}
              stroke="#cbd5f5"
            />
            <YAxis
              tickLine={false}
              axisLine
              tick={{ fill: '#64748b', fontSize: 12 }}
              stroke="#cbd5f5"
              domain={[0, 5]}
            />
            <Tooltip />
            <Line type="monotone" dataKey="rating" stroke="#6366f1" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
