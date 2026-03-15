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
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div
            key={stat.label}
            className="w-full min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-3 shadow-md ring-1 ring-slate-200/40 backdrop-blur sm:p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 sm:text-sm">{stat.label}</p>
                <p className="mt-1 text-lg font-semibold text-slate-900 sm:mt-2 sm:text-2xl">
                  {stat.value}
                </p>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-10 sm:w-10">
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
