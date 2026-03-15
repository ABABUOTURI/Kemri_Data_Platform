'use client'

import type { SettingsData } from '@/components/settings/SettingsContent'

type SecuritySettingsProps = {
  data: SettingsData
  onChange: (patch: Partial<SettingsData>) => void
}

const inputClasses =
  'h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

export function SecuritySettings({ data, onChange }: SecuritySettingsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="space-y-2 text-sm text-slate-600">
        Password Minimum Length
        <input
          type="number"
          className={inputClasses}
          value={data.minPasswordLength}
          onChange={(event) => onChange({ minPasswordLength: Number(event.target.value) })}
          min={6}
        />
      </label>
      <label className="space-y-2 text-sm text-slate-600">
        Session Timeout Duration
        <select
          className={inputClasses}
          value={data.sessionTimeout}
          onChange={(event) => onChange({ sessionTimeout: event.target.value })}
        >
          <option value="15 minutes">15 minutes</option>
          <option value="30 minutes">30 minutes</option>
          <option value="1 hour">1 hour</option>
        </select>
      </label>
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
        <div>
          <p className="text-sm font-medium text-slate-700">Require Special Characters</p>
          <p className="text-xs text-slate-500">Strengthen password security</p>
        </div>
        <button
          type="button"
          onClick={() => onChange({ requireSpecialChars: !data.requireSpecialChars })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
            data.requireSpecialChars ? 'border-primary/40 bg-primary' : 'border-slate-200 bg-slate-200'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
              data.requireSpecialChars ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
        <div>
          <p className="text-sm font-medium text-slate-700">Enable Two Factor Authentication</p>
          <p className="text-xs text-slate-500">Extra account protection</p>
        </div>
        <button
          type="button"
          onClick={() => onChange({ enable2FA: !data.enable2FA })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
            data.enable2FA ? 'border-primary/40 bg-primary' : 'border-slate-200 bg-slate-200'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
              data.enable2FA ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
      <label className="space-y-2 text-sm text-slate-600 sm:col-span-2">
        IP Access Restrictions
        <input
          className={inputClasses}
          value={data.ipRestrictions}
          onChange={(event) => onChange({ ipRestrictions: event.target.value })}
          placeholder="e.g. 192.168.1.0/24"
        />
      </label>
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 sm:col-span-2">
        <div>
          <p className="text-sm font-medium text-slate-700">Audit Logging</p>
          <p className="text-xs text-slate-500">Enable system activity logging</p>
        </div>
        <button
          type="button"
          onClick={() => onChange({ auditLogging: !data.auditLogging })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
            data.auditLogging ? 'border-primary/40 bg-primary' : 'border-slate-200 bg-slate-200'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
              data.auditLogging ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  )
}
