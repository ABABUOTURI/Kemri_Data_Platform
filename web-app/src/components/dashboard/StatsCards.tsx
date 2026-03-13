'use client'

import type { ComponentType } from 'react'
import { Building2, ClipboardList, Database, Users } from 'lucide-react'

type Stat = {
  label: string
  value: string
  icon: ComponentType<{ className?: string }>
}

const stats: Stat[] = [
  { label: 'Total Users', value: '1,248', icon: Users },
  { label: 'Total Departments', value: '18', icon: Building2 },
  { label: 'Active Surveys', value: '26', icon: ClipboardList },
  { label: 'Total Responses', value: '86,420', icon: Database },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-md ring-1 ring-slate-200/40 backdrop-blur"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{stat.label}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">{stat.value}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
