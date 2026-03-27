'use client'

import { ToggleSwitch } from '@/components/data-analyst/settings/ToggleSwitch'

type DashboardSettingsProps = {
  landingPage: string
  dateRange: string
  aiInsights: boolean
  drilldown: boolean
  onChange: (key: string, value: string | boolean) => void
}

export function DashboardSettings({
  landingPage,
  dateRange,
  aiInsights,
  drilldown,
  onChange,
}: DashboardSettingsProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Dashboard Preferences</p>
      <div className="mt-4 space-y-3 text-sm text-slate-600">
        <label className="text-sm text-slate-600">
          Default Landing Page
          <select
            className="mt-2 h-9 w-full rounded-lg border border-slate-200 bg-white px-3"
            value={landingPage}
            onChange={(e) => onChange('landingPage', e.target.value)}
          >
            <option>Overview</option>
            <option>Data Explorer</option>
            <option>Insights</option>
          </select>
        </label>
        <label className="text-sm text-slate-600">
          Default Date Range
          <select
            className="mt-2 h-9 w-full rounded-lg border border-slate-200 bg-white px-3"
            value={dateRange}
            onChange={(e) => onChange('dateRange', e.target.value)}
          >
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
        </label>
        <div className="flex items-center justify-between">
          <span>AI Insights</span>
          <ToggleSwitch checked={aiInsights} onChange={(value) => onChange('aiInsights', value)} />
        </div>
        <div className="flex items-center justify-between">
          <span>Enable Drill-down</span>
          <ToggleSwitch checked={drilldown} onChange={(value) => onChange('drilldown', value)} />
        </div>
      </div>
    </div>
  )
}
