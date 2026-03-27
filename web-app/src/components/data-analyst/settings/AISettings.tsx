'use client'

import { ToggleSwitch } from '@/components/data-analyst/settings/ToggleSwitch'

type AISettingsProps = {
  enabled: boolean
  sensitivity: string
  predictionMode: string
  onChange: (key: string, value: string | boolean) => void
}

export function AISettings({ enabled, sensitivity, predictionMode, onChange }: AISettingsProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">AI & Insights</p>
      <div className="mt-4 space-y-3 text-sm text-slate-600">
        <div className="flex items-center justify-between">
          <span>Enable AI Insights</span>
          <ToggleSwitch checked={enabled} onChange={(value) => onChange('enabled', value)} />
        </div>
        <label className="text-sm text-slate-600">
          Insight Sensitivity
          <select
            className="mt-2 h-9 w-full rounded-lg border border-slate-200 bg-white px-3"
            value={sensitivity}
            onChange={(e) => onChange('sensitivity', e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>
        <label className="text-sm text-slate-600">
          Prediction Mode
          <select
            className="mt-2 h-9 w-full rounded-lg border border-slate-200 bg-white px-3"
            value={predictionMode}
            onChange={(e) => onChange('predictionMode', e.target.value)}
          >
            <option>Short-term</option>
            <option>Mid-term</option>
            <option>Long-term</option>
          </select>
        </label>
      </div>
    </div>
  )
}
