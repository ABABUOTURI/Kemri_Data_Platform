'use client'

import { ToggleSwitch } from '@/components/data-analyst/settings/ToggleSwitch'

type SystemSettingsProps = {
  theme: string
  language: string
  timezone: string
  onChange: (key: string, value: string | boolean) => void
}

export function SystemSettings({ theme, language, timezone, onChange }: SystemSettingsProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">System</p>
      <div className="mt-4 space-y-3 text-sm text-slate-600">
        <div className="flex items-center justify-between">
          <span>Theme</span>
          <ToggleSwitch checked={theme === 'Dark'} onChange={(value) => onChange('theme', value ? 'Dark' : 'Light')} />
        </div>
        <label className="text-sm text-slate-600">
          Language
          <select
            className="mt-2 h-9 w-full rounded-lg border border-slate-200 bg-white px-3"
            value={language}
            onChange={(e) => onChange('language', e.target.value)}
          >
            <option>English</option>
            <option>Swahili</option>
            <option>French</option>
          </select>
        </label>
        <label className="text-sm text-slate-600">
          Timezone
          <select
            className="mt-2 h-9 w-full rounded-lg border border-slate-200 bg-white px-3"
            value={timezone}
            onChange={(e) => onChange('timezone', e.target.value)}
          >
            <option>Africa/Nairobi</option>
            <option>UTC</option>
            <option>America/New_York</option>
          </select>
        </label>
      </div>
    </div>
  )
}
