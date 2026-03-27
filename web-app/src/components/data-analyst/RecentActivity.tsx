'use client'

import { Card } from '@/components/ui/card'

const activities = [
  { title: 'Submission processed', detail: 'Influenza Sentinel Survey', time: '2 mins ago' },
  { title: 'Review completed', detail: 'Dataset 2026-03-24', time: '25 mins ago' },
  { title: 'Assignment updated', detail: 'Influenza Vaccination Audit', time: '1 hour ago' },
  { title: 'New dataset ingested', detail: 'TB Case Review', time: 'Yesterday' },
]

export function RecentActivity() {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Recent Activity</p>
      <div className="mt-4 space-y-3">
        {activities.map((activity) => (
          <div key={activity.title} className="flex items-start justify-between gap-3 text-sm">
            <div>
              <p className="font-medium text-slate-800">{activity.title}</p>
              <p className="text-xs text-slate-500">{activity.detail}</p>
            </div>
            <span className="text-xs text-slate-400">{activity.time}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
