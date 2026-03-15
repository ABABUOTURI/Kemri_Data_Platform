import { Card } from '@/components/ui/card'
import { Building, UserCheck, UserX, Users } from 'lucide-react'

type UserStatsCardsProps = {
  totalUsers: number
  totalDepartments: number
  activeUsers: number
  inactiveUsers: number
}

const statCards = [
  { key: 'totalUsers', label: 'Total Users', icon: Users },
  { key: 'totalDepartments', label: 'Total Departments', icon: Building },
  { key: 'activeUsers', label: 'Active Users', icon: UserCheck },
  { key: 'inactiveUsers', label: 'Inactive Users', icon: UserX },
] as const

export function UserStatsCards({
  totalUsers,
  totalDepartments,
  activeUsers,
  inactiveUsers,
}: UserStatsCardsProps) {
  const values = { totalUsers, totalDepartments, activeUsers, inactiveUsers }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statCards.map((card) => {
        const Icon = card.icon
        return (
          <Card
            key={card.key}
            className="rounded-xl border-slate-200 bg-white/90 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-semibold text-slate-900">
                  {values[card.key]}
                </p>
                <p className="text-sm text-slate-500">{card.label}</p>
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
