'use client'

import type { SettingsData } from '@/components/settings/SettingsContent'

type FileUploadSettingsProps = {
  data: SettingsData
  onChange: (patch: Partial<SettingsData>) => void
}

const inputClasses =
  'h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

const fileTypes = ['CSV', 'JSON', 'XLSX']

export function FileUploadSettings({ data, onChange }: FileUploadSettingsProps) {
  const toggleFileType = (type: string) => {
    const updated = data.allowedFileTypes.includes(type)
      ? data.allowedFileTypes.filter((item) => item !== type)
      : [...data.allowedFileTypes, type]
    onChange({ allowedFileTypes: updated })
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="space-y-2 text-sm text-slate-600">
        Max Upload Size
        <select
          className={inputClasses}
          value={data.maxUploadSize}
          onChange={(event) => onChange({ maxUploadSize: event.target.value })}
        >
          <option value="10MB">10MB</option>
          <option value="50MB">50MB</option>
        </select>
      </label>
      <label className="space-y-2 text-sm text-slate-600">
        Upload Storage Provider
        <select
          className={inputClasses}
          value={data.storageProvider}
          onChange={(event) => onChange({ storageProvider: event.target.value })}
        >
          <option value="Supabase Storage">Supabase Storage</option>
          <option value="AWS S3">AWS S3</option>
          <option value="Azure Blob">Azure Blob</option>
        </select>
      </label>
      <div className="space-y-2 text-sm text-slate-600 sm:col-span-2">
        <p className="font-medium text-slate-700">Allowed File Types</p>
        <div className="flex flex-wrap gap-2">
          {fileTypes.map((type) => {
            const active = data.allowedFileTypes.includes(type)
            return (
              <button
                key={type}
                type="button"
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? 'border-primary/40 bg-primary/10 text-primary'
                    : 'border-slate-200 bg-white text-slate-600'
                }`}
                onClick={() => toggleFileType(type)}
              >
                {type}
              </button>
            )
          })}
        </div>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 sm:col-span-2">
        <div>
          <p className="text-sm font-medium text-slate-700">Enable Encrypted File Uploads</p>
          <p className="text-xs text-slate-500">Protect sensitive uploads</p>
        </div>
        <button
          type="button"
          onClick={() => onChange({ encryptedUploads: !data.encryptedUploads })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
            data.encryptedUploads ? 'border-primary/40 bg-primary' : 'border-slate-200 bg-slate-200'
          }`}
        >
          <span
            className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
              data.encryptedUploads ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  )
}
