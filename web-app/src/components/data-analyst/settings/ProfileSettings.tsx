'use client'

import { Input } from '@/components/ui/input'

type ProfileSettingsProps = {
  name: string
  email: string
  role: string
  onChange: (key: 'name' | 'email') => (value: string) => void
}

export function ProfileSettings({ name, email, role, onChange }: ProfileSettingsProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Profile</p>
      <div className="mt-4 space-y-3">
        <label className="text-sm text-slate-600">
          Profile Picture
          <input
            type="file"
            className="mt-2 block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
          />
        </label>
        <label className="text-sm text-slate-600">
          Name
          <Input value={name} onChange={(e) => onChange('name')(e.target.value)} />
        </label>
        <label className="text-sm text-slate-600">
          Email
          <Input value={email} onChange={(e) => onChange('email')(e.target.value)} />
        </label>
        <label className="text-sm text-slate-600">
          Role
          <Input value={role} readOnly />
        </label>
      </div>
    </div>
  )
}
