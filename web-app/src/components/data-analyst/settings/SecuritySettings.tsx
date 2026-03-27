'use client'

import { Input } from '@/components/ui/input'
import { ToggleSwitch } from '@/components/data-analyst/settings/ToggleSwitch'

type SecuritySettingsProps = {
  twoFactor: boolean
  sessionInfo: string
  onChange: (key: string, value: string | boolean) => void
  passwords: { current: string; next: string; confirm: string }
  onPasswordChange: (key: 'current' | 'next' | 'confirm', value: string) => void
}

export function SecuritySettings({
  twoFactor,
  sessionInfo,
  onChange,
  passwords,
  onPasswordChange,
}: SecuritySettingsProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Security</p>
      <div className="mt-4 space-y-3 text-sm text-slate-600">
        <label className="text-sm text-slate-600">
          Current Password
          <Input type="password" value={passwords.current} onChange={(e) => onPasswordChange('current', e.target.value)} />
        </label>
        <label className="text-sm text-slate-600">
          New Password
          <Input type="password" value={passwords.next} onChange={(e) => onPasswordChange('next', e.target.value)} />
        </label>
        <label className="text-sm text-slate-600">
          Confirm Password
          <Input type="password" value={passwords.confirm} onChange={(e) => onPasswordChange('confirm', e.target.value)} />
        </label>
        <div className="flex items-center justify-between">
          <span>Enable 2FA</span>
          <ToggleSwitch checked={twoFactor} onChange={(value) => onChange('twoFactor', value)} />
        </div>
        <p className="text-xs text-slate-500">Session: {sessionInfo}</p>
      </div>
    </div>
  )
}
