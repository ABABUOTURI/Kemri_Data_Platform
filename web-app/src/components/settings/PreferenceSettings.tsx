'use client'

import type { SettingsData } from '@/components/settings/SettingsContent'

type PreferenceSettingsProps = {
  data: SettingsData
  onChange: (patch: Partial<SettingsData>) => void
}

const inputClasses =
  'h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

export function PreferenceSettings({ data, onChange }: PreferenceSettingsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="space-y-2 text-sm text-slate-600">
        Default Language
        <select
          className={inputClasses}
          value={data.language}
          onChange={(event) => onChange({ language: event.target.value })}
        >
          <option value="English">English</option>
          <option value="Swahili">Swahili</option>
        </select>
      </label>
      <label className="space-y-2 text-sm text-slate-600">
        Date Format
        <select
          className={inputClasses}
          value={data.dateFormat}
          onChange={(event) => onChange({ dateFormat: event.target.value })}
        >
          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
        </select>
      </label>
      <label className="space-y-2 text-sm text-slate-600">
        Default Dashboard Landing Page
        <select
          className={inputClasses}
          value={data.landingPage}
          onChange={(event) => onChange({ landingPage: event.target.value })}
        >
          <option value="Admin Dashboard">Admin Dashboard</option>
          <option value="Survey Monitoring">Survey Monitoring</option>
          <option value="Activity Logs">Activity Logs</option>
        </select>
      </label>
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
        <div>
          <p className="text-sm font-medium text-slate-700">Enable Dark Mode</p>
          <p className="text-xs text-slate-500">Switch interface theme</p>
        </div>
        <button
          type="button"
          onClick={() => onChange({ darkMode: !data.darkMode })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
            data.darkMode ? 'border-primary/40 bg-primary' : 'border-slate-200 bg-slate-200'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
              data.darkMode ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  )
}
