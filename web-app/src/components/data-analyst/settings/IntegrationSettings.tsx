'use client'

import { Input } from '@/components/ui/input'
import { ToggleSwitch } from '@/components/data-analyst/settings/ToggleSwitch'

type IntegrationSettingsProps = {
  slackEnabled: boolean
  apiKey: string
  webhook: string
  onChange: (key: string, value: string | boolean) => void
}

export function IntegrationSettings({ slackEnabled, apiKey, webhook, onChange }: IntegrationSettingsProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Integrations</p>
      <div className="mt-4 space-y-3 text-sm text-slate-600">
        <div className="flex items-center justify-between">
          <span>Slack Integration</span>
          <ToggleSwitch checked={slackEnabled} onChange={(value) => onChange('slackEnabled', value)} />
        </div>
        <label className="text-sm text-slate-600">
          API Key
          <Input value={apiKey} onChange={(e) => onChange('apiKey', e.target.value)} />
        </label>
        <label className="text-sm text-slate-600">
          Webhook URL
          <Input value={webhook} onChange={(e) => onChange('webhook', e.target.value)} />
        </label>
      </div>
    </div>
  )
}
