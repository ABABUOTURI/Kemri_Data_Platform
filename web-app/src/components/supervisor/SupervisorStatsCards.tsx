import { Card } from '@/components/ui/card'
import { Activity, ClipboardList, Database, Wifi } from 'lucide-react'

type SupervisorStatsCardsProps = {
  totalSurveys: number
  activeSurveys: number
  totalResponses: number
  staffOnline: number
  loading?: boolean
}

const stats = [
  { key: 'totalSurveys', label: 'Total Surveys', icon: ClipboardList },
  { key: 'activeSurveys', label: 'Active Surveys', icon: Activity },
  { key: 'totalResponses', label: 'Total Responses', icon: Database },
  { key: 'staffOnline', label: 'Field Staff Online', icon: Wifi },
] as const

export function SupervisorStatsCards({
  totalSurveys,
  activeSurveys,
  totalResponses,
  staffOnline,
  loading,
}: SupervisorStatsCardsProps) {
  const values = { totalSurveys, activeSurveys, totalResponses, staffOnline }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card
            key={stat.key}
            className="rounded-xl border-slate-200 bg-white/90 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            {loading ? (
              <div className="space-y-3">
                <div className="h-6 w-24 animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-semibold text-slate-900">{values[stat.key]}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            )}
          </Card>
        )
      })}
    </div>
  )
}
