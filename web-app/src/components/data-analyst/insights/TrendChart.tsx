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

type TrendChartProps = {
  data: { date: string; responses: number; movingAvg: number }[]
}

export function TrendChart({ data }: TrendChartProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Responses Over Time</p>
      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="date" tickLine={false} axisLine tick={{ fill: '#64748b', fontSize: 12 }} stroke="#cbd5f5" />
            <YAxis tickLine={false} axisLine tick={{ fill: '#64748b', fontSize: 12 }} stroke="#cbd5f5" />
            <Tooltip />
            <Line type="monotone" dataKey="responses" stroke="#0ea5e9" strokeWidth={2} />
            <Line type="monotone" dataKey="movingAvg" stroke="#22c55e" strokeDasharray="4 4" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
