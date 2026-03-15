import { Card } from '@/components/ui/card'
import { Building, Building2 } from 'lucide-react'

type DepartmentStatsCardsProps = {
  activeDepartments: number
  totalDepartments: number
}

const stats = [
  { key: 'activeDepartments', label: 'Active Departments', icon: Building2 },
  { key: 'totalDepartments', label: 'Total Departments', icon: Building },
] as const

export function DepartmentStatsCards({
  activeDepartments,
  totalDepartments,
}: DepartmentStatsCardsProps) {
  const values = { activeDepartments, totalDepartments }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card
            key={stat.key}
            className="rounded-xl border-slate-200 bg-white/90 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-semibold text-slate-900">{values[stat.key]}</p>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
                <Icon className="h-6 w-6" />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
