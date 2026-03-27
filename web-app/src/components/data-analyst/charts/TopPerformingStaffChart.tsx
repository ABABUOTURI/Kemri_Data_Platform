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

const data = [
  { staff: 'Grace', responses: 190 },
  { staff: 'David', responses: 170 },
  { staff: 'Faith', responses: 155 },
  { staff: 'Brian', responses: 145 },
  { staff: 'Esther', responses: 120 },
]

export function TopPerformingStaffChart() {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Top Performing Staff</p>
      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis
              dataKey="staff"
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
              width={28}
            />
            <Tooltip />
            <Bar dataKey="responses" fill="#2563eb" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
