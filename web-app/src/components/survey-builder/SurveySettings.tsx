'use client'

import type { SurveySettings } from '@/store/useSurveyBuilderStore'

type SurveySettingsPanelProps = {
  settings: SurveySettings
  onChange: (patch: Partial<SurveySettings>) => void
}

export function SurveySettingsPanel({ settings, onChange }: SurveySettingsPanelProps) {
  return (
    <div className="space-y-3">
      {[
        {
          key: 'collectRespondentName',
          label: 'Collect respondent name',
        },
        {
          key: 'allowAnonymous',
          label: 'Allow anonymous responses',
        },
        {
          key: 'enableGpsCapture',
          label: 'Enable GPS capture',
        },
        {
          key: 'requireAllQuestions',
          label: 'Require all questions',
        },
        {
          key: 'autoSave',
          label: 'Auto-save draft',
        },
      ].map((item) => (
        <div
          key={item.key}
          className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2"
        >
          <p className="text-sm font-medium text-slate-700">{item.label}</p>
          <button
            type="button"
            onClick={() =>
              onChange({
                [item.key]: !settings[item.key as keyof SurveySettings],
              } as Partial<SurveySettings>)
            }
            className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
              settings[item.key as keyof SurveySettings]
                ? 'border-primary/40 bg-primary'
                : 'border-slate-200 bg-slate-200'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
                settings[item.key as keyof SurveySettings] ? 'translate-x-5' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      ))}
      <label className="space-y-2 text-sm text-slate-600">
        Survey Expiration Date
        <input
          type="date"
          className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          value={settings.expirationDate}
          onChange={(event) => onChange({ expirationDate: event.target.value })}
        />
      </label>
    </div>
  )
}
