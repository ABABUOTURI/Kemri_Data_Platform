'use client'

import type { SettingsData } from '@/components/settings/SettingsContent'

type NotificationSettingsProps = {
  data: SettingsData
  onChange: (patch: Partial<SettingsData>) => void
}

const inputClasses =
  'h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

export function NotificationSettings({ data, onChange }: NotificationSettingsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {[
        {
          key: 'emailNotifications',
          label: 'Email Notifications',
          helper: 'Send system updates via email',
        },
        {
          key: 'surveyCompletionAlerts',
          label: 'Survey Completion Alerts',
          helper: 'Notify when surveys complete',
        },
        {
          key: 'datasetExportNotifications',
          label: 'Dataset Export Notifications',
          helper: 'Alert when data exports',
        },
        {
          key: 'userLoginAlerts',
          label: 'User Login Alerts',
          helper: 'Track system sign-ins',
        },
      ].map((item) => (
        <div
          key={item.key}
          className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2"
        >
          <div>
            <p className="text-sm font-medium text-slate-700">{item.label}</p>
            <p className="text-xs text-slate-500">{item.helper}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({
                [item.key]: !data[item.key as keyof SettingsData],
              } as Partial<SettingsData>)
            }
            className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
              data[item.key as keyof SettingsData]
                ? 'border-primary/40 bg-primary'
                : 'border-slate-200 bg-slate-200'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
                data[item.key as keyof SettingsData] ? 'translate-x-5' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      ))}
      <label className="space-y-2 text-sm text-slate-600 sm:col-span-2">
        Notification Frequency
        <select
          className={inputClasses}
          value={data.notificationFrequency}
          onChange={(event) => onChange({ notificationFrequency: event.target.value })}
        >
          <option value="Real-time">Real-time</option>
          <option value="Daily summary">Daily summary</option>
          <option value="Weekly summary">Weekly summary</option>
        </select>
      </label>
    </div>
  )
}
