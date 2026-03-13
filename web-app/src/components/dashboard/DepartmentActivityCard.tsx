'use client'

import { ArrowUpRight } from 'lucide-react'
import { RadialSummaryChart } from './SurveyRadialChart'

const departmentData = [
  { name: 'Influenza', value: 28, fill: 'var(--kemri-primary)' },
  { name: 'Malaria', value: 32, fill: 'var(--kemri-light)' },
  { name: 'HIV', value: 22, fill: 'var(--kemri-red)' },
  { name: 'TB', value: 18, fill: 'var(--kemri-maroon)' },
]

export function DepartmentActivityCard() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-md ring-1 ring-slate-200/40 backdrop-blur">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Departments Overview</h2>
          <p className="mt-1 text-sm text-slate-500">
            Active departments and their current workload distribution.
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary ring-2 ring-primary/20">
            4
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
            Total Departments
          </span>
        </div>
      </div>

      <div className="mt-4 flex-1 rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-sm backdrop-blur">
        <RadialSummaryChart
          totalLabel="Departments"
          totalValue="4"
          data={departmentData}
          height={180}
          linkHref="/admin/departments"
        />
        <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
          {departmentData.map((item) => (
            <span key={item.name} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.fill }} />
              {item.name}
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white"
      >
        View More
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </div>
  )
}
