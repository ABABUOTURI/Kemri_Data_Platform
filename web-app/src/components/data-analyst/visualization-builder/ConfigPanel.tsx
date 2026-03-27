'use client'

import { Input } from '@/components/ui/input'

type ConfigPanelProps = {
  title: string
  description: string
  xAxis: string
  yAxis: string
  groupBy: string
  aggregation: string
  color: string
  showLegend: boolean
  showLabels: boolean
  sorting: string
  onChange: (key: string, value: string | boolean) => void
}

export function ConfigPanel({
  title,
  description,
  xAxis,
  yAxis,
  groupBy,
  aggregation,
  color,
  showLegend,
  showLabels,
  sorting,
  onChange,
}: ConfigPanelProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Configuration</p>

      <div className="mt-4 space-y-4 text-sm text-slate-600">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">General</p>
          <div className="mt-2 space-y-2">
            <Input value={title} onChange={(e) => onChange('title', e.target.value)} placeholder="Chart title" />
            <Input value={description} onChange={(e) => onChange('description', e.target.value)} placeholder="Description" />
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Data Mapping</p>
          <div className="mt-2 space-y-2">
            <select className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3" value={xAxis} onChange={(e) => onChange('xAxis', e.target.value)}>
              <option value="">X-axis</option>
              <option value="department">Department</option>
              <option value="survey">Survey</option>
              <option value="location">Location</option>
              <option value="date">Date</option>
            </select>
            <select className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3" value={yAxis} onChange={(e) => onChange('yAxis', e.target.value)}>
              <option value="">Y-axis</option>
              <option value="responses">Responses</option>
              <option value="score">Score</option>
            </select>
            <select className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3" value={groupBy} onChange={(e) => onChange('groupBy', e.target.value)}>
              <option value="">Group By</option>
              <option value="department">Department</option>
              <option value="survey">Survey</option>
              <option value="location">Location</option>
            </select>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Aggregation</p>
          <select className="mt-2 h-9 w-full rounded-lg border border-slate-200 bg-white px-3" value={aggregation} onChange={(e) => onChange('aggregation', e.target.value)}>
            <option value="count">Count</option>
            <option value="sum">Sum</option>
            <option value="avg">Average</option>
          </select>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Styling</p>
          <div className="mt-2 space-y-2">
            <input type="color" value={color} onChange={(e) => onChange('color', e.target.value)} className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3" />
            <select className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3" value={sorting} onChange={(e) => onChange('sorting', e.target.value)}>
              <option value="none">No Sorting</option>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
            <label className="flex items-center gap-2 text-xs">
              <input type="checkbox" checked={showLegend} onChange={(e) => onChange('showLegend', e.target.checked)} />
              Show Legend
            </label>
            <label className="flex items-center gap-2 text-xs">
              <input type="checkbox" checked={showLabels} onChange={(e) => onChange('showLabels', e.target.checked)} />
              Show Labels
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}
