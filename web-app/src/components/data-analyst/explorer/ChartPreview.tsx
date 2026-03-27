'use client'

import { Card } from '@/components/ui/card'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts'

const departmentData = [
  { name: 'Influenza', value: 12 },
  { name: 'Malaria', value: 10 },
  { name: 'HIV', value: 8 },
  { name: 'TB', value: 6 },
]

const statusData = [
  { name: 'Completed', value: 22, color: '#22c55e' },
  { name: 'Pending', value: 8, color: '#f59e0b' },
  { name: 'Draft', value: 6, color: '#94a3b8' },
]

const trendData = [
  { date: '03-20', responses: 4 },
  { date: '03-21', responses: 6 },
  { date: '03-22', responses: 8 },
  { date: '03-23', responses: 5 },
  { date: '03-24', responses: 7 },
]

export function ChartPreview() {
  return (
    <div className="space-y-4">
      <Card className="rounded-xl border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur">
        <p className="text-sm font-semibold text-slate-900">Responses by Department</p>
        <div className="mt-3 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={departmentData}>
              <XAxis dataKey="name" tickLine={false} axisLine />
              <YAxis tickLine={false} axisLine />
              <Tooltip />
              <Bar dataKey="value" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="rounded-xl border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur">
        <p className="text-sm font-semibold text-slate-900">Status Distribution</p>
        <div className="mt-3 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={70}>
                {statusData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="rounded-xl border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur">
        <p className="text-sm font-semibold text-slate-900">Responses Over Time</p>
        <div className="mt-3 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <XAxis dataKey="date" tickLine={false} axisLine />
              <YAxis tickLine={false} axisLine />
              <Tooltip />
              <Line type="monotone" dataKey="responses" stroke="#0ea5e9" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}
