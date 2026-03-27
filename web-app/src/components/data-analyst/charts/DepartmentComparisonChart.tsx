'use client'

import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/card'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const baseData = {
  Year: [
    { department: 'Influenza', responses: 1320 },
    { department: 'Malaria', responses: 1180 },
    { department: 'HIV', responses: 1040 },
    { department: 'TB', responses: 920 },
  ],
  Month: [
    { department: 'Influenza', responses: 320 },
    { department: 'Malaria', responses: 280 },
    { department: 'HIV', responses: 220 },
    { department: 'TB', responses: 190 },
  ],
  Week: [
    { department: 'Influenza', responses: 84 },
    { department: 'Malaria', responses: 74 },
    { department: 'HIV', responses: 58 },
    { department: 'TB', responses: 52 },
  ],
  Day: [
    { department: 'Influenza', responses: 18 },
    { department: 'Malaria', responses: 14 },
    { department: 'HIV', responses: 11 },
    { department: 'TB', responses: 9 },
  ],
}

export function DepartmentComparisonChart() {
  const [department, setDepartment] = useState('All Departments')
  const [range, setRange] = useState<keyof typeof baseData>('Month')

  const data = useMemo(() => {
    const scoped = baseData[range]
    if (department === 'All Departments') return scoped
    return scoped.filter((item) => item.department === department)
  }, [department, range])

  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-900">Department Comparison</p>
        <div className="flex items-center gap-2">
          <select
            className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-600"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
          >
            <option>All Departments</option>
            {baseData.Month.map((item) => (
              <option key={item.department}>{item.department}</option>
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
          <BarChart data={data}>
            <XAxis
              dataKey="department"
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
            <Bar dataKey="responses" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
