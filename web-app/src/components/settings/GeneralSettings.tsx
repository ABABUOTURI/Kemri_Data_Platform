'use client'

import type { SettingsData } from '@/components/settings/SettingsContent'
import { Upload } from 'lucide-react'

type GeneralSettingsProps = {
  data: SettingsData
  onChange: (patch: Partial<SettingsData>) => void
}

const inputClasses =
  'h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

export function GeneralSettings({ data, onChange }: GeneralSettingsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="space-y-2 text-sm text-slate-600">
        Platform Name
        <input
          className={inputClasses}
          value={data.platformName}
          onChange={(event) => onChange({ platformName: event.target.value })}
        />
      </label>
      <label className="space-y-2 text-sm text-slate-600">
        Organization Name
        <input
          className={inputClasses}
          value={data.organizationName}
          onChange={(event) => onChange({ organizationName: event.target.value })}
        />
      </label>
      <label className="space-y-2 text-sm text-slate-600 sm:col-span-2">
        Research Institute Address
        <input
          className={inputClasses}
          value={data.address}
          onChange={(event) => onChange({ address: event.target.value })}
        />
      </label>
      <label className="space-y-2 text-sm text-slate-600">
        System Contact Email
        <input
          type="email"
          className={inputClasses}
          value={data.contactEmail}
          onChange={(event) => onChange({ contactEmail: event.target.value })}
        />
      </label>
      <label className="space-y-2 text-sm text-slate-600">
        System Logo Upload
        <div className="flex items-center gap-2">
          <input
            className={inputClasses}
            value={data.logoUrl}
            onChange={(event) => onChange({ logoUrl: event.target.value })}
            placeholder="Logo URL"
          />
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300"
          >
            <Upload className="h-4 w-4" />
          </button>
        </div>
      </label>
      <label className="space-y-2 text-sm text-slate-600">
        Primary Theme Color
        <input
          type="color"
          className="h-10 w-16 rounded-lg border border-slate-200 bg-white"
          value={data.primaryColor}
          onChange={(event) => onChange({ primaryColor: event.target.value })}
        />
      </label>
      <label className="space-y-2 text-sm text-slate-600">
        Timezone
        <input
          className={inputClasses}
          value={data.timezone}
          onChange={(event) => onChange({ timezone: event.target.value })}
        />
      </label>
    </div>
  )
}
