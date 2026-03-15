import { Card } from '@/components/ui/card'
import { BarChart3, CheckCircle, ClipboardList, Clock, XCircle } from 'lucide-react'

type SurveyStatsCardsProps = {
  totalSurveys: number
  pendingSurveys: number
  completedSurveys: number
  cancelledSurveys: number
  totalResponses: number
}

const stats = [
  { key: 'totalSurveys', label: 'Total Surveys', icon: ClipboardList },
  { key: 'pendingSurveys', label: 'Pending Surveys', icon: Clock },
  { key: 'completedSurveys', label: 'Completed Surveys', icon: CheckCircle },
  { key: 'cancelledSurveys', label: 'Cancelled Surveys', icon: XCircle },
  { key: 'totalResponses', label: 'Total Responses', icon: BarChart3 },
] as const

export function SurveyStatsCards({
  totalSurveys,
  pendingSurveys,
  completedSurveys,
  cancelledSurveys,
  totalResponses,
}: SurveyStatsCardsProps) {
  const values = {
    totalSurveys,
    pendingSurveys,
    completedSurveys,
    cancelledSurveys,
    totalResponses,
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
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
