'use client'

import { ToggleSwitch } from '@/components/data-analyst/settings/ToggleSwitch'

type NotificationSettingsProps = {
  emailEnabled: boolean
  frequency: string
  triggers: { newResponses: boolean; insights: boolean; anomalies: boolean }
  onToggle: (key: keyof NotificationSettingsProps['triggers'] | 'emailEnabled') => void
  onFrequencyChange: (value: string) => void
}

export function NotificationSettings({
  emailEnabled,
  frequency,
  triggers,
  onToggle,
  onFrequencyChange,
}: NotificationSettingsProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Notifications</p>
      <div className="mt-4 space-y-4 text-sm text-slate-600">
        <div className="flex items-center justify-between">
          <span>Email Notifications</span>
          <ToggleSwitch checked={emailEnabled} onChange={() => onToggle('emailEnabled')} />
        </div>
        <label className="text-sm text-slate-600">
          Frequency
          <select
            className="mt-2 h-9 w-full rounded-lg border border-slate-200 bg-white px-3"
            value={frequency}
            onChange={(e) => onFrequencyChange(e.target.value)}
          >
            <option>Real-time</option>
            <option>Daily</option>
            <option>Weekly</option>
          </select>
        </label>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Triggers</p>
          <div className="flex items-center justify-between">
            <span>New Responses</span>
            <ToggleSwitch checked={triggers.newResponses} onChange={() => onToggle('newResponses')} />
          </div>
          <div className="flex items-center justify-between">
            <span>Insights Generated</span>
            <ToggleSwitch checked={triggers.insights} onChange={() => onToggle('insights')} />
          </div>
          <div className="flex items-center justify-between">
            <span>Anomalies Detected</span>
            <ToggleSwitch checked={triggers.anomalies} onChange={() => onToggle('anomalies')} />
          </div>
        </div>
      </div>
    </div>
  )
}
