'use client'

import { Card } from '@/components/ui/card'
import type { ReactNode } from 'react'

type KpiCardProps = {
  title: string
  value: string
  icon: ReactNode
  trend?: string
}

export function KpiCard({ title, value, icon, trend }: KpiCardProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="rounded-lg bg-primary/10 p-2 text-primary">{icon}</div>
        <div className="text-right">
          <p className="text-2xl font-semibold text-slate-900">{value}</p>
          {trend && <p className="text-xs text-emerald-600">{trend}</p>}
        </div>
      </div>
      <p className="mt-3 text-sm font-semibold text-slate-700">{title}</p>
    </Card>
  )
}
