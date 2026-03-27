'use client'

import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/card'
import { FunnelChart, Funnel, Tooltip, LabelList, ResponsiveContainer } from 'recharts'

const baseData = {
  Year: [
    { name: 'Assigned', value: 1420 },
    { name: 'Started', value: 1160 },
    { name: 'Completed', value: 920 },
  ],
  Month: [
    { name: 'Assigned', value: 420 },
    { name: 'Started', value: 310 },
    { name: 'Completed', value: 260 },
  ],
  Week: [
    { name: 'Assigned', value: 110 },
    { name: 'Started', value: 84 },
    { name: 'Completed', value: 62 },
  ],
  Day: [
    { name: 'Assigned', value: 38 },
    { name: 'Started', value: 26 },
    { name: 'Completed', value: 20 },
  ],
}

const departmentMultiplier: Record<string, number> = {
  'All Departments': 1,
  Influenza: 1.05,
  Malaria: 0.92,
  HIV: 0.88,
  TB: 0.84,
}

export function CompletionFunnel() {
  const [department, setDepartment] = useState('All Departments')
  const [range, setRange] = useState<keyof typeof baseData>('Month')

  const data = useMemo(() => {
    const multiplier = departmentMultiplier[department] ?? 1
    return baseData[range].map((item) => ({
      ...item,
      value: Math.round(item.value * multiplier),
    }))
  }, [department, range])

  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-900">Completion Funnel</p>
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
          <FunnelChart>
            <Tooltip />
            <Funnel dataKey="value" data={data} isAnimationActive>
              <LabelList position="right" fill="#1f2937" stroke="none" dataKey="name" />
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
