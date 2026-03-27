'use client'

import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/card'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const baseData = {
  Year: [
    { time: 'Q1', submissions: 240 },
    { time: 'Q2', submissions: 320 },
    { time: 'Q3', submissions: 280 },
    { time: 'Q4', submissions: 360 },
  ],
  Month: [
    { time: 'W1', submissions: 62 },
    { time: 'W2', submissions: 78 },
    { time: 'W3', submissions: 70 },
    { time: 'W4', submissions: 88 },
  ],
  Week: [
    { time: 'Mon', submissions: 42 },
    { time: 'Tue', submissions: 58 },
    { time: 'Wed', submissions: 72 },
    { time: 'Thu', submissions: 60 },
    { time: 'Fri', submissions: 80 },
    { time: 'Sat', submissions: 44 },
    { time: 'Sun', submissions: 32 },
  ],
  Day: [
    { time: '6am', submissions: 12 },
    { time: '9am', submissions: 24 },
    { time: '12pm', submissions: 30 },
    { time: '3pm', submissions: 28 },
    { time: '6pm', submissions: 20 },
    { time: '9pm', submissions: 14 },
  ],
}

const departmentMultiplier: Record<string, number> = {
  'All Departments': 1,
  Influenza: 1.1,
  Malaria: 0.95,
  HIV: 0.9,
  TB: 0.85,
}

export function SubmissionPatternsChart() {
  const [department, setDepartment] = useState('All Departments')
  const [range, setRange] = useState<keyof typeof baseData>('Week')

  const data = useMemo(() => {
    const multiplier = departmentMultiplier[department] ?? 1
    return baseData[range].map((item) => ({
      time: item.time,
      submissions: Math.round(item.submissions * multiplier),
    }))
  }, [department, range])

  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-900">Submission Patterns</p>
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
          <AreaChart data={data}>
            <XAxis
              dataKey="time"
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
            <Area type="monotone" dataKey="submissions" stroke="#6366f1" fill="#c7d2fe" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
