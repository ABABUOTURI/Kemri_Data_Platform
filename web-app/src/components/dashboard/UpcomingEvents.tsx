'use client'

import { ChevronRight } from 'lucide-react'

const events = [
  {
    title: 'Malaria Surveillance Briefing',
    date: 'Mar 18, 2026',
    department: 'Epidemiology',
    status: 'Scheduled',
  },
  {
    title: 'Field Data Review Workshop',
    date: 'Mar 22, 2026',
    department: 'Field Operations',
    status: 'Confirmed',
  },
  {
    title: 'Lab Quality Assurance Audit',
    date: 'Mar 25, 2026',
    department: 'Diagnostics',
    status: 'In Progress',
  },
  {
    title: 'Monthly Research Sync',
    date: 'Apr 02, 2026',
    department: 'Clinical Studies',
    status: 'Scheduled',
  },
]

const statusStyles: Record<string, string> = {
  Scheduled: 'bg-sky-50 text-sky-600',
  Confirmed: 'bg-emerald-50 text-emerald-600',
  'In Progress': 'bg-amber-50 text-amber-600',
}

export function UpcomingEvents() {
  return (
    <div className="w-full min-w-0 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-md ring-1 ring-slate-200/40 backdrop-blur sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-900 sm:text-lg">Upcoming Events</h2>
        <span className="text-xs text-slate-400 sm:text-sm">Next 30 days</span>
      </div>
      <div className="relative">
        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {events.map((event) => (
            <div
              key={event.title}
              className="min-w-[200px] rounded-xl border border-slate-200/70 bg-white/85 p-3 shadow-sm backdrop-blur sm:min-w-[220px] sm:p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-xs font-semibold text-slate-900 sm:text-sm">{event.title}</h3>
                <span
                  className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                    statusStyles[event.status] ?? 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {event.status}
                </span>
              </div>
              <p className="mt-2 text-[10px] text-slate-500 sm:text-xs">{event.date}</p>
              <p className="text-[10px] text-slate-400 sm:text-xs">{event.department}</p>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-full bg-white/80 px-2 py-1 text-xs text-slate-400 shadow-sm backdrop-blur">
          <ChevronRight className="h-3 w-3" />
          Scroll
        </div>
      </div>
    </div>
  )
}
