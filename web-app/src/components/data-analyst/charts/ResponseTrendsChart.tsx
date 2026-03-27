'use client'

import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/card'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const baseData = {
  Year: [
    { label: '2019', responses: 820 },
    { label: '2020', responses: 920 },
    { label: '2021', responses: 1080 },
    { label: '2022', responses: 980 },
    { label: '2023', responses: 1240 },
    { label: '2024', responses: 1320 },
  ],
  Month: [
    { label: 'Jan', responses: 120 },
    { label: 'Feb', responses: 190 },
    { label: 'Mar', responses: 260 },
    { label: 'Apr', responses: 220 },
    { label: 'May', responses: 310 },
    { label: 'Jun', responses: 280 },
  ],
  Week: [
    { label: 'W1', responses: 42 },
    { label: 'W2', responses: 56 },
    { label: 'W3', responses: 68 },
    { label: 'W4', responses: 49 },
  ],
  Day: [
    { label: 'Mon', responses: 18 },
    { label: 'Tue', responses: 22 },
    { label: 'Wed', responses: 28 },
    { label: 'Thu', responses: 25 },
    { label: 'Fri', responses: 31 },
    { label: 'Sat', responses: 19 },
    { label: 'Sun', responses: 14 },
  ],
}

const departmentMultiplier: Record<string, number> = {
  'All Departments': 1,
  Influenza: 1.05,
  Malaria: 0.95,
  HIV: 0.9,
  TB: 0.85,
}

export function ResponseTrendsChart() {
  const [department, setDepartment] = useState('All Departments')
  const [range, setRange] = useState<keyof typeof baseData>('Month')

  const data = useMemo(() => {
    const multiplier = departmentMultiplier[department] ?? 1
    return baseData[range].map((item) => ({
      label: item.label,
      responses: Math.round(item.responses * multiplier),
    }))
  }, [department, range])

  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-900">Response Trends</p>
        <div className="flex items-center gap-2">
          <select
            className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-600"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
          >
            {Object.keys(departmentMultiplier).map((dept) => (
              <option key={dept}>{dept}</option>
            ))}
          </select>
          <select
            className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-600"
            value={range}
            onChange={(event) => setRange(event.target.value as keyof typeof baseData)}
          >
            {Object.keys(baseData).map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <button className="h-8 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 transition hover:border-primary/40 hover:bg-primary/10">
            Download
          </button>
        </div>
      </div>
      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis
              dataKey="label"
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
            />
            <Tooltip />
            <Line type="monotone" dataKey="responses" stroke="#2563eb" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
