'use client'

import { Card } from '@/components/ui/card'

type ColumnProfile = {
  name: string
  type: string
  missing: string
  unique: number
  min?: number
  max?: number
}

type DataProfilingProps = {
  profiles: ColumnProfile[]
}

export function DataProfiling({ profiles }: DataProfilingProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Data Profiling</p>
      <div className="mt-4 space-y-3 text-xs text-slate-600">
        {profiles.map((profile) => (
          <div key={profile.name} className="rounded-lg border border-slate-200 p-3">
            <p className="text-sm font-semibold text-slate-800">{profile.name}</p>
            <div className="mt-2 grid gap-1">
              <p>Type: {profile.type}</p>
              <p>Missing: {profile.missing}</p>
              <p>Unique: {profile.unique}</p>
              {profile.min !== undefined && <p>Min: {profile.min}</p>}
              {profile.max !== undefined && <p>Max: {profile.max}</p>}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
