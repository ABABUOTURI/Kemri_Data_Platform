'use client'

import { ArrowUpRight } from 'lucide-react'
import { RadialSummaryChart } from './SurveyRadialChart'

const responseData = [
  { name: 'Verified', value: 64, fill: 'var(--kemri-primary)' },
  { name: 'Pending', value: 21, fill: 'var(--kemri-light)' },
  { name: 'Flagged', value: 15, fill: 'var(--kemri-red)' },
]

export function ResponsesCard() {
  return (
    <div className="flex w-full min-w-0 min-h-[420px] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-md ring-1 ring-slate-200/40 backdrop-blur sm:min-h-[460px] sm:p-5">
      <div>
        <h2 className="text-base font-semibold text-slate-900 sm:text-lg">Responses Collected</h2>
        <p className="text-xs text-slate-500 sm:text-sm">Snapshot of verified submissions.</p>
      </div>

      <div className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200/70 bg-white/80 p-3 shadow-sm backdrop-blur sm:p-4">
          <p className="text-xs text-slate-400">This Week</p>
          <p className="mt-2 text-xl font-semibold text-slate-900 sm:text-2xl">12,840</p>
          <p className="text-xs text-emerald-600">+8.4% vs last week</p>
        </div>
        <div className="rounded-xl border border-slate-200/70 bg-white/80 p-3 shadow-sm backdrop-blur sm:p-4">
          <p className="text-xs text-slate-400">Monthly Total</p>
          <p className="mt-2 text-xl font-semibold text-slate-900 sm:text-2xl">48,320</p>
          <p className="text-xs text-slate-500">Across 18 departments</p>
        </div>
      </div>

      <div className="mt-3 flex-1 rounded-2xl border border-slate-200/70 bg-white/80 p-3 shadow-sm backdrop-blur sm:mt-4 sm:p-4">
        <RadialSummaryChart
          totalLabel="Total"
          totalValue="48,320"
          data={responseData}
          height={170}
          linkHref="/admin/responses"
        />
        <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-500 sm:text-xs">
          {responseData.map((item) => (
            <span key={item.name} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.fill }} />
              {item.name}
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-white sm:mt-4 sm:text-sm"
      >
        View More
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </div>
  )
}
