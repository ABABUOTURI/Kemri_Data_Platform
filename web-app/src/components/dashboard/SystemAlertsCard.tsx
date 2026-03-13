'use client'

import { ChevronDown } from 'lucide-react'
import { SurveyRadialChart } from './SurveyRadialChart'

const alerts = [
  { title: 'Sync delay detected', time: '5 minutes ago', level: 'Medium' },
  { title: 'Two-factor auth update', time: '1 hour ago', level: 'Low' },
  { title: 'Survey QA review pending', time: 'Today', level: 'High' },
]

const activities = [
  { title: 'Department of Virology uploaded 120 responses', time: 'Today, 09:24' },
  { title: 'New survey "Vector Mapping" activated', time: 'Yesterday, 16:08' },
]

export function SystemAlertsCard() {
  return (
    <div className="grid gap-5 rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-md ring-1 ring-slate-200/40 backdrop-blur lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">System Alerts</h2>
          <p className="text-sm text-slate-500">Latest platform signals that need attention.</p>
        </div>
        <div className="relative">
          <div className="max-h-40 space-y-3 overflow-y-auto pr-2 no-scrollbar">
            {alerts.map((alert) => (
              <div
                key={alert.title}
                className="rounded-xl border border-slate-200/70 bg-white/80 p-3 text-sm text-slate-700 shadow-sm backdrop-blur"
              >
                <div className="flex items-center justify-between font-medium">
                  <span>{alert.title}</span>
                  <span className="text-xs text-slate-400">{alert.level}</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{alert.time}</p>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute bottom-1 right-2 flex items-center text-slate-400">
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
        <div className="relative border-t border-slate-100 pt-3">
          <h3 className="text-sm font-semibold text-slate-900">Recent Activities</h3>
          <div className="mt-2 max-h-20 space-y-2 overflow-y-auto pr-2 text-sm text-slate-600 no-scrollbar">
            {activities.map((activity) => (
              <div key={activity.title}>
                <p className="font-medium">{activity.title}</p>
                <p className="text-xs text-slate-400">{activity.time}</p>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute bottom-1 right-2 flex items-center text-slate-400">
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
      </div>
      <div className="rounded-2xl border border-slate-200/70 bg-white/85 p-4 shadow-sm backdrop-blur">
        <div className="mb-3">
          <h2 className="text-lg font-semibold text-slate-900">Survey Statistics</h2>
          <p className="text-sm text-slate-500">Distribution of current survey states.</p>
        </div>
        <SurveyRadialChart />
        <div className="mt-4 space-y-2 text-sm text-slate-600">
          <div className="flex items-center justify-between">
            <span>Completed Surveys</span>
            <span className="font-semibold text-slate-900">72%</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Pending Surveys</span>
            <span className="font-semibold text-slate-900">18%</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Active Surveys</span>
            <span className="font-semibold text-slate-900">42%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
