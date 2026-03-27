'use client'

import { ToggleSwitch } from '@/components/data-analyst/settings/ToggleSwitch'

type DataSettingsProps = {
  chartType: string
  refreshInterval: string
  liveUpdates: boolean
  sampling: boolean
  onChange: (key: string, value: string | boolean) => void
}

export function DataSettings({
  chartType,
  refreshInterval,
  liveUpdates,
  sampling,
  onChange,
}: DataSettingsProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Data & Visualization</p>
      <div className="mt-4 space-y-3 text-sm text-slate-600">
        <label className="text-sm text-slate-600">
          Default Chart Type
          <select
            className="mt-2 h-9 w-full rounded-lg border border-slate-200 bg-white px-3"
            value={chartType}
            onChange={(e) => onChange('chartType', e.target.value)}
          >
            <option>Bar</option>
            <option>Line</option>
            <option>Pie</option>
          </select>
        </label>
        <label className="text-sm text-slate-600">
          Auto-refresh Interval
          <select
            className="mt-2 h-9 w-full rounded-lg border border-slate-200 bg-white px-3"
            value={refreshInterval}
            onChange={(e) => onChange('refreshInterval', e.target.value)}
          >
            <option>5 minutes</option>
            <option>15 minutes</option>
            <option>30 minutes</option>
          </select>
        </label>
        <div className="flex items-center justify-between">
          <span>Live Updates</span>
          <ToggleSwitch checked={liveUpdates} onChange={(value) => onChange('liveUpdates', value)} />
        </div>
        <div className="flex items-center justify-between">
          <span>Data Sampling</span>
          <ToggleSwitch checked={sampling} onChange={(value) => onChange('sampling', value)} />
        </div>
      </div>
    </div>
  )
}
