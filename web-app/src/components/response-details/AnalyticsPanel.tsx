'use client'

import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const completionData = [
  { name: 'Completed', value: 72, color: '#10b981' },
  { name: 'Pending', value: 18, color: '#f59e0b' },
  { name: 'Rejected', value: 10, color: '#ef4444' },
]

const numericQuestionData = [
  { name: 'Q2', value: 34 },
  { name: 'Q4', value: 20 },
  { name: 'Q5', value: 12 },
]

export function AnalyticsPanel() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Response Analytics</p>

      <div className="mt-4 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={completionData} dataKey="value" nameKey="name" innerRadius={40} outerRadius={70}>
              {completionData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 h-36">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={numericQuestionData}>
            <XAxis dataKey="name" tickLine={false} axisLine={false} />
            <YAxis tickLine={false} axisLine={false} width={24} />
            <Tooltip />
            <Bar dataKey="value" fill="#2563eb" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
