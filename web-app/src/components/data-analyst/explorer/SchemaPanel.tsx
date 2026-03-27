'use client'

import { Input } from '@/components/ui/input'

type FieldItem = {
  id: string
  label: string
  checked: boolean
}

type SchemaPanelProps = {
  search: string
  fields: FieldItem[]
  onSearchChange: (value: string) => void
  onToggle: (fieldId: string) => void
}

export function SchemaPanel({ search, fields, onSearchChange, onToggle }: SchemaPanelProps) {
  const filtered = fields.filter((field) =>
    field.label.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="rounded-xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-900">Data Fields</p>
      </div>
      <div className="mt-3">
        <Input
          placeholder="Search fields"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="mt-4 space-y-3 text-sm text-slate-700">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Survey Name</p>
          <div className="mt-2 space-y-2">
            {filtered.map((field) => (
              <label key={field.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={field.checked}
                  onChange={() => onToggle(field.id)}
                />
                <span>{field.label}</span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Respondent Info
          </p>
          <p className="mt-2 text-xs text-slate-500">Fields selected above apply here.</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Survey Answers
          </p>
          <p className="mt-2 text-xs text-slate-500">Preview fields in the table.</p>
        </div>
      </div>
    </div>
  )
}
