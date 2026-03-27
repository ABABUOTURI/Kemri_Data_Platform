'use client'

import { Card } from '@/components/ui/card'
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { StaffRecord } from '@/components/data-analyst/staff-performance/StaffTable'

type PerformanceScatterProps = {
  data: StaffRecord[]
}

export function PerformanceScatter({ data }: PerformanceScatterProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Performance Scatter</p>
      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart>
            <XAxis
              type="number"
              dataKey="responses_submitted"
              name="Responses"
              tickLine={false}
              axisLine
              tick={{ fill: '#64748b', fontSize: 12 }}
              stroke="#cbd5f5"
            />
            <YAxis
              type="number"
              dataKey="kpi_rating"
              name="KPI"
              tickLine={false}
              axisLine
              tick={{ fill: '#64748b', fontSize: 12 }}
              stroke="#cbd5f5"
              domain={[0, 5]}
            />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Scatter data={data} fill="#2563eb" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
