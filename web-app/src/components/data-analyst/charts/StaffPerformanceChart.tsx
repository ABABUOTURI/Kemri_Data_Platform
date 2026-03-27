'use client'

import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/card'
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const baseData = {
  Year: [
    { staff: 'Grace', responses: 190 },
    { staff: 'David', responses: 170 },
    { staff: 'Faith', responses: 155 },
    { staff: 'Brian', responses: 145 },
    { staff: 'Esther', responses: 120 },
    { staff: 'Kevin', responses: 110 },
    { staff: 'Mercy', responses: 95 },
    { staff: 'Peter', responses: 90 },
    { staff: 'Aisha', responses: 88 },
    { staff: 'John', responses: 85 },
    { staff: 'Sarah', responses: 80 },
    { staff: 'Naomi', responses: 78 },
    { staff: 'Michael', responses: 74 },
    { staff: 'Brian K', responses: 70 },
    { staff: 'Lydia', responses: 65 },
    { staff: 'Eunice', responses: 62 },
    { staff: 'Daniel', responses: 58 },
    { staff: 'Isaac', responses: 52 },
    { staff: 'Patricia', responses: 48 },
    { staff: 'Victor', responses: 40 },
  ],
  Month: [
    { staff: 'Grace', responses: 90 },
    { staff: 'David', responses: 70 },
    { staff: 'Faith', responses: 55 },
    { staff: 'Brian', responses: 45 },
    { staff: 'Esther', responses: 42 },
    { staff: 'Kevin', responses: 40 },
    { staff: 'Mercy', responses: 36 },
    { staff: 'Peter', responses: 34 },
    { staff: 'Aisha', responses: 32 },
    { staff: 'John', responses: 30 },
    { staff: 'Sarah', responses: 28 },
    { staff: 'Naomi', responses: 26 },
    { staff: 'Michael', responses: 24 },
    { staff: 'Brian K', responses: 22 },
    { staff: 'Lydia', responses: 20 },
    { staff: 'Eunice', responses: 18 },
    { staff: 'Daniel', responses: 16 },
    { staff: 'Isaac', responses: 14 },
    { staff: 'Patricia', responses: 12 },
    { staff: 'Victor', responses: 10 },
  ],
  Week: [
    { staff: 'Grace', responses: 24 },
    { staff: 'David', responses: 22 },
    { staff: 'Faith', responses: 20 },
    { staff: 'Brian', responses: 18 },
    { staff: 'Esther', responses: 16 },
    { staff: 'Kevin', responses: 15 },
    { staff: 'Mercy', responses: 14 },
    { staff: 'Peter', responses: 13 },
    { staff: 'Aisha', responses: 12 },
    { staff: 'John', responses: 11 },
    { staff: 'Sarah', responses: 10 },
    { staff: 'Naomi', responses: 9 },
    { staff: 'Michael', responses: 8 },
    { staff: 'Brian K', responses: 7 },
    { staff: 'Lydia', responses: 6 },
    { staff: 'Eunice', responses: 5 },
    { staff: 'Daniel', responses: 4 },
    { staff: 'Isaac', responses: 4 },
    { staff: 'Patricia', responses: 3 },
    { staff: 'Victor', responses: 2 },
  ],
  Day: [
    { staff: 'Grace', responses: 5 },
    { staff: 'David', responses: 4 },
    { staff: 'Faith', responses: 4 },
    { staff: 'Brian', responses: 3 },
    { staff: 'Esther', responses: 3 },
    { staff: 'Kevin', responses: 3 },
    { staff: 'Mercy', responses: 2 },
    { staff: 'Peter', responses: 2 },
    { staff: 'Aisha', responses: 2 },
    { staff: 'John', responses: 2 },
    { staff: 'Sarah', responses: 2 },
    { staff: 'Naomi', responses: 2 },
    { staff: 'Michael', responses: 1 },
    { staff: 'Brian K', responses: 1 },
    { staff: 'Lydia', responses: 1 },
    { staff: 'Eunice', responses: 1 },
    { staff: 'Daniel', responses: 1 },
    { staff: 'Isaac', responses: 1 },
    { staff: 'Patricia', responses: 1 },
    { staff: 'Victor', responses: 1 },
  ],
}

export function StaffPerformanceChart() {
  const [department, setDepartment] = useState('All Departments')
  const [range, setRange] = useState<keyof typeof baseData>('Month')

  const data = useMemo(() => {
    const list = baseData[range]
    if (department === 'All Departments') return list
    return list.map((item) => ({
      ...item,
      responses: Math.max(1, Math.round(item.responses * 0.85)),
    }))
  }, [department, range])

  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-900">Staff Performance</p>
        <div className="flex items-center gap-2">
          <select
            className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-600"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
          >
            <option>All Departments</option>
            <option>Influenza</option>
            <option>Malaria</option>
            <option>HIV</option>
            <option>TB</option>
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
            <Bar dataKey="responses" radius={[6, 6, 0, 0]}>
              {data.map((entry) => (
                <Cell
                  key={entry.staff}
                  fill={entry.responses <= 20 ? '#ef4444' : '#22c55e'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
