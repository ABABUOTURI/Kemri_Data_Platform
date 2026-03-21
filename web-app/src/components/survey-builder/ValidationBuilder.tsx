'use client'

import type { QuestionType } from '@/components/survey-builder/QuestionTypeSelector'

export type ValidationRules = {
  required: boolean
  minValue?: number
  maxValue?: number
  regex?: string
  maxFileSize?: string
  allowedFormats?: string
}

type ValidationBuilderProps = {
  type: QuestionType
  rules: ValidationRules
  onChange: (rules: ValidationRules) => void
}

const inputClasses =
  'h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

export function ValidationBuilder({ type, rules, onChange }: ValidationBuilderProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Validation
        </p>
        <button
          type="button"
          onClick={() => onChange({ ...rules, required: !rules.required })}
          className={`relative inline-flex h-5 w-9 items-center rounded-full border transition ${
            rules.required ? 'border-primary/40 bg-primary' : 'border-slate-200 bg-slate-200'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition ${
              rules.required ? 'translate-x-4' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
      {(type === 'number' || type === 'rating') && (
        <div className="grid gap-2 sm:grid-cols-2">
          <label className="space-y-1 text-xs text-slate-500">
            Min Value
            <input
              type="number"
              className={inputClasses}
              value={rules.minValue ?? ''}
              onChange={(event) =>
                onChange({ ...rules, minValue: Number(event.target.value) })
              }
            />
          </label>
          <label className="space-y-1 text-xs text-slate-500">
            Max Value
            <input
              type="number"
              className={inputClasses}
              value={rules.maxValue ?? ''}
              onChange={(event) =>
                onChange({ ...rules, maxValue: Number(event.target.value) })
              }
            />
          </label>
        </div>
      )}
      {type === 'text' && (
        <label className="mt-2 block space-y-1 text-xs text-slate-500">
          Regex
          <input
            className={inputClasses}
            value={rules.regex ?? ''}
            onChange={(event) => onChange({ ...rules, regex: event.target.value })}
            placeholder="^[a-zA-Z]+$"
          />
        </label>
      )}
      {['photo', 'audio', 'video'].includes(type) && (
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <label className="space-y-1 text-xs text-slate-500">
            Max File Size
            <input
              className={inputClasses}
              value={rules.maxFileSize ?? ''}
              onChange={(event) => onChange({ ...rules, maxFileSize: event.target.value })}
              placeholder="10MB"
            />
          </label>
          <label className="space-y-1 text-xs text-slate-500">
            Allowed Formats
            <input
              className={inputClasses}
              value={rules.allowedFormats ?? ''}
              onChange={(event) => onChange({ ...rules, allowedFormats: event.target.value })}
              placeholder="jpg, png, mp4"
            />
          </label>
        </div>
      )}
    </div>
  )
}
