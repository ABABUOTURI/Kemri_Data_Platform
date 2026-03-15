'use client'

import type { SettingsData } from '@/components/settings/SettingsContent'

type MediaTypeSettingsProps = {
  data: SettingsData
  onChange: (patch: Partial<SettingsData>) => void
}

const inputClasses =
  'h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

const mediaTypes = ['Image', 'Audio', 'Video']

export function MediaTypeSettings({ data, onChange }: MediaTypeSettingsProps) {
  const toggleMediaType = (type: string) => {
    const updated = data.allowedMediaTypes.includes(type)
      ? data.allowedMediaTypes.filter((item) => item !== type)
      : [...data.allowedMediaTypes, type]
    onChange({ allowedMediaTypes: updated })
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2 text-sm text-slate-600 sm:col-span-2">
        <p className="font-medium text-slate-700">Allowed Media Types for Surveys</p>
        <div className="flex flex-wrap gap-2">
          {mediaTypes.map((type) => {
            const active = data.allowedMediaTypes.includes(type)
            return (
              <button
                key={type}
                type="button"
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? 'border-primary/40 bg-primary/10 text-primary'
                    : 'border-slate-200 bg-white text-slate-600'
                }`}
                onClick={() => toggleMediaType(type)}
              >
                {type}
              </button>
            )
          })}
        </div>
      </div>
      <label className="space-y-2 text-sm text-slate-600">
        Max Media Size
        <select
          className={inputClasses}
          value={data.maxMediaSize}
          onChange={(event) => onChange({ maxMediaSize: event.target.value })}
        >
          <option value="25MB">25MB</option>
          <option value="50MB">50MB</option>
        </select>
      </label>
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
        <div>
          <p className="text-sm font-medium text-slate-700">Allow GPS Tagged Photos</p>
          <p className="text-xs text-slate-500">Capture location with uploads</p>
        </div>
        <button
          type="button"
          onClick={() => onChange({ gpsTaggedPhotos: !data.gpsTaggedPhotos })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
            data.gpsTaggedPhotos ? 'border-primary/40 bg-primary' : 'border-slate-200 bg-slate-200'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
              data.gpsTaggedPhotos ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
        <div>
          <p className="text-sm font-medium text-slate-700">Enable Field Evidence Upload</p>
          <p className="text-xs text-slate-500">Allow supporting media uploads</p>
        </div>
        <button
          type="button"
          onClick={() => onChange({ fieldEvidenceUpload: !data.fieldEvidenceUpload })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
            data.fieldEvidenceUpload ? 'border-primary/40 bg-primary' : 'border-slate-200 bg-slate-200'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
              data.fieldEvidenceUpload ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  )
}
