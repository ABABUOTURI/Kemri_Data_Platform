'use client'

import type { SettingsData } from '@/components/settings/SettingsContent'

type SyncSettingsProps = {
  data: SettingsData
  onChange: (patch: Partial<SettingsData>) => void
}

const inputClasses =
  'h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

export function SyncSettings({ data, onChange }: SyncSettingsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
        <div>
          <p className="text-sm font-medium text-slate-700">Enable Offline Sync</p>
          <p className="text-xs text-slate-500">Store data when offline</p>
        </div>
        <button
          type="button"
          onClick={() => onChange({ offlineSync: !data.offlineSync })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
            data.offlineSync ? 'border-primary/40 bg-primary' : 'border-slate-200 bg-slate-200'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
              data.offlineSync ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
        <div>
          <p className="text-sm font-medium text-slate-700">Enable Background Upload</p>
          <p className="text-xs text-slate-500">Sync while app is closed</p>
        </div>
        <button
          type="button"
          onClick={() => onChange({ backgroundUpload: !data.backgroundUpload })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
            data.backgroundUpload ? 'border-primary/40 bg-primary' : 'border-slate-200 bg-slate-200'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
              data.backgroundUpload ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
      <label className="space-y-2 text-sm text-slate-600">
        Max Retry Attempts for Sync
        <input
          type="number"
          className={inputClasses}
          value={data.maxRetryAttempts}
          onChange={(event) => onChange({ maxRetryAttempts: Number(event.target.value) })}
          min={1}
        />
      </label>
      <label className="space-y-2 text-sm text-slate-600">
        Sync Frequency
        <select
          className={inputClasses}
          value={data.syncFrequency}
          onChange={(event) => onChange({ syncFrequency: event.target.value })}
        >
          <option value="Immediate">Immediate</option>
          <option value="5 minutes">5 minutes</option>
          <option value="15 minutes">15 minutes</option>
        </select>
      </label>
      <label className="space-y-2 text-sm text-slate-600 sm:col-span-2">
        Data Conflict Resolution
        <select
          className={inputClasses}
          value={data.conflictResolution}
          onChange={(event) => onChange({ conflictResolution: event.target.value })}
        >
          <option value="Server Wins">Server Wins</option>
          <option value="Client Wins">Client Wins</option>
          <option value="Manual Resolution">Manual Resolution</option>
        </select>
      </label>
    </div>
  )
}
