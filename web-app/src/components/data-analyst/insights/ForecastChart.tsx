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

type ForecastChartProps = {
  data: { date: string; actual: number; forecast: number }[]
}

export function ForecastChart({ data }: ForecastChartProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Forecast</p>
      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="date" tickLine={false} axisLine tick={{ fill: '#64748b', fontSize: 12 }} stroke="#cbd5f5" />
            <YAxis tickLine={false} axisLine tick={{ fill: '#64748b', fontSize: 12 }} stroke="#cbd5f5" />
            <Tooltip />
            <Line type="monotone" dataKey="actual" stroke="#2563eb" strokeWidth={2} />
            <Line type="monotone" dataKey="forecast" stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 4" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
