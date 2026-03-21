'use client'

import { Input } from '@/components/ui/input'
import type { Question } from '@/store/useSurveyBuilderStore'

type QuestionRendererProps = {
  question: Question
  value: any
  error?: string
  onChange: (value: any) => void
}

const STAR_COUNT = 5

export function QuestionRenderer({ question, value, error, onChange }: QuestionRendererProps) {
  return (
    <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <p className="text-sm font-semibold text-slate-900">
          {question.label}
          {question.required && <span className="ml-1 text-rose-500">*</span>}
        </p>
        {question.description && <p className="text-xs text-slate-500">{question.description}</p>}
      </div>

      {question.type === 'text' && (
        <Input
          placeholder={question.placeholder ?? ''}
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
        />
      )}

      {question.type === 'paragraph' && (
        <textarea
          className="min-h-[110px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
        />
      )}

      {['email', 'phone'].includes(question.type) && (
        <Input
          type={question.type === 'email' ? 'email' : 'tel'}
          placeholder={question.placeholder ?? ''}
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
        />
      )}

      {question.type === 'number' && (
        <Input
          type="number"
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value === '' ? '' : Number(event.target.value))}
        />
      )}

      {question.type === 'date' && (
        <Input type="date" value={value ?? ''} onChange={(event) => onChange(event.target.value)} />
      )}

      {question.type === 'dropdown' && (
        <select
          className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
        >
          <option value="">Select an option</option>
          {(question.options ?? []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      )}

      {question.type === 'radio' && (
        <div className="space-y-2 text-sm text-slate-600">
          {(question.options ?? []).map((option) => (
            <label key={option} className="flex items-center gap-2">
              <input
                type="radio"
                name={question.id}
                checked={value === option}
                onChange={() => onChange(option)}
              />
              {option}
            </label>
          ))}
        </div>
      )}

      {['checkbox', 'multi-select'].includes(question.type) && (
        <div className="space-y-2 text-sm text-slate-600">
          {(question.options ?? []).map((option) => {
            const selected = Array.isArray(value) ? value.includes(option) : false
            return (
              <label key={option} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={(event) => {
                    const current = Array.isArray(value) ? value : []
                    if (event.target.checked) {
                      onChange([...current, option])
                    } else {
                      onChange(current.filter((item) => item !== option))
                    }
                  }}
                />
                {option}
              </label>
            )
          })}
        </div>
      )}

      {question.type === 'rating' && (
        <div className="flex items-center gap-2">
          {Array.from({ length: STAR_COUNT }).map((_, index) => {
            const starValue = index + 1
            const active = Number(value) >= starValue
            return (
              <button
                key={starValue}
                type="button"
                onClick={() => onChange(starValue)}
                className={`text-lg ${active ? 'text-amber-400' : 'text-slate-300'}`}
              >
                ★
              </button>
            )
          })}
        </div>
      )}

      {question.type === 'matrix' && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs text-slate-600">
            <thead>
              <tr>
                <th className="border border-slate-200 p-2"></th>
                {(question.matrix?.columns ?? []).map((col) => (
                  <th key={col} className="border border-slate-200 p-2">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(question.matrix?.rows ?? []).map((row) => {
                const rowValue = value?.[row]
                return (
                  <tr key={row}>
                    <td className="border border-slate-200 p-2">{row}</td>
                    {(question.matrix?.columns ?? []).map((col) => {
                      const isCheckbox = question.matrix?.inputType === 'checkbox'
                      const checked = isCheckbox
                        ? Array.isArray(rowValue) && rowValue.includes(col)
                        : rowValue === col
                      return (
                        <td key={col} className="border border-slate-200 p-2 text-center">
                          <input
                            type={isCheckbox ? 'checkbox' : 'radio'}
                            name={`${question.id}-${row}`}
                            checked={checked}
                            onChange={(event) => {
                              if (isCheckbox) {
                                const current = Array.isArray(rowValue) ? rowValue : []
                                const updated = event.target.checked
                                  ? [...current, col]
                                  : current.filter((item) => item !== col)
                                onChange({ ...(value ?? {}), [row]: updated })
                              } else {
                                onChange({ ...(value ?? {}), [row]: col })
                              }
                            }}
                          />
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {question.type === 'gps' && (
        <div className="space-y-2 rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span>
              {value ? `Captured: ${value}` : 'GPS not captured yet.'}
            </span>
            <button
              type="button"
              className="rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600"
              onClick={() => {
                if (typeof navigator !== 'undefined' && 'geolocation' in navigator) {
                  navigator.geolocation.getCurrentPosition(
                    (position) => {
                      const coords = `${position.coords.latitude.toFixed(5)}, ${position.coords.longitude.toFixed(5)}`
                      onChange(coords)
                    },
                    () => onChange('GPS capture unavailable')
                  )
                } else {
                  onChange('GPS capture unavailable')
                }
              }}
            >
              Capture Location
            </button>
          </div>
        </div>
      )}

      {['image', 'audio', 'video'].includes(question.type) && (
        <div className="space-y-2 rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>{value?.name ? `Selected: ${value.name}` : 'No file uploaded yet.'}</span>
            <label className="cursor-pointer rounded-md border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
              Upload
              <input
                type="file"
                accept={
                  question.type === 'image'
                    ? 'image/*'
                    : question.type === 'audio'
                      ? 'audio/*'
                      : 'video/*'
                }
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (file) onChange(file)
                }}
              />
            </label>
          </div>
        </div>
      )}

      {question.type === 'time' && (
        <Input type="time" value={value ?? ''} onChange={(event) => onChange(event.target.value)} />
      )}

      {error && <p className="text-xs text-rose-500">{error}</p>}
    </div>
  )
}
