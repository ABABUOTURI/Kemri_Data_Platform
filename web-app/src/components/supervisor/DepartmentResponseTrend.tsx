'use client'

import { Card } from '@/components/ui/card'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

type DepartmentResponseTrendProps = {
  data: { name: string; value: number }[]
  loading?: boolean
}

export function DepartmentResponseTrend({ data, loading }: DepartmentResponseTrendProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2">
        <p className="text-sm font-semibold text-slate-900">Department Response Trend</p>
        <p className="text-xs text-slate-500">Responses over time</p>
      </div>
      {loading ? (
        <div className="h-48 w-full animate-pulse rounded-xl bg-slate-100" />
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06abdd" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#06abdd" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#06abdd"
              fillOpacity={1}
              fill="url(#trendFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </Card>
  )
}
