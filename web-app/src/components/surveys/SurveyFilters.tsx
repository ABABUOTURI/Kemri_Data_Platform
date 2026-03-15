'use client'

import { Card } from '@/components/ui/card'
import { Activity, Database, PieChart } from 'lucide-react'

type SurveyAnalytics = {
  completionRate: number
  totalResponses: number
  completedResponses: number
  pendingResponses: number
}

type SurveyFiltersProps = {
  department: string
  departments: string[]
  onDepartmentChange: (department: string) => void
  analytics: SurveyAnalytics
}

export function SurveyFilters({
  department,
  departments,
  onDepartmentChange,
  analytics,
}: SurveyFiltersProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <Card className="rounded-xl border-slate-200 bg-white/90 p-4 shadow-sm">
        <label className="space-y-2 text-sm text-slate-600">
          Filter by Department
          <select
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            value={department}
            onChange={(event) => onDepartmentChange(event.target.value)}
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </label>
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="rounded-xl border-slate-200 bg-white/90 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Completion Rate</p>
              <p className="text-2xl font-semibold text-slate-900">{analytics.completionRate}%</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <Activity className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
            <div
              className="h-2 rounded-full bg-primary"
              style={{ width: `${analytics.completionRate}%` }}
            />
          </div>
        </Card>
        <Card className="rounded-xl border-slate-200 bg-white/90 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Response Count</p>
              <p className="text-2xl font-semibold text-slate-900">
                {analytics.totalResponses}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <Database className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-2 text-xs text-slate-500">Total responses captured.</p>
        </Card>
        <Card className="rounded-xl border-slate-200 bg-white/90 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Response Stats</p>
              <p className="text-xs text-slate-500">Completed: {analytics.completedResponses}</p>
              <p className="text-xs text-slate-500">Pending: {analytics.pendingResponses}</p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <PieChart className="h-5 w-5" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
