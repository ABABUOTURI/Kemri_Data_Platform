'use client'

import { Card } from '@/components/ui/card'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

type StaffPerformanceChartProps = {
  data: { staff: string; responses: number }[]
  loading?: boolean
}

export function StaffPerformanceChart({ data, loading }: StaffPerformanceChartProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2">
        <p className="text-sm font-semibold text-slate-900">Staff Performance</p>
        <p className="text-xs text-slate-500">Responses submitted per field staff</p>
      </div>
      {loading ? (
        <div className="h-52 w-full animate-pulse rounded-xl bg-slate-100" />
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="staff" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="responses" fill="#06abdd" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Card>
  )
}
