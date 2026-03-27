'use client'

import { BarChart3, LineChart, PieChart, Flame, TrendingUp } from 'lucide-react'

export type ChartType = 'bar' | 'line' | 'pie' | 'heatmap' | 'trend'

const chartOptions: { id: ChartType; label: string; icon: JSX.Element }[] = [
  { id: 'bar', label: 'Bar Chart', icon: <BarChart3 className="h-4 w-4" /> },
  { id: 'line', label: 'Line Chart', icon: <LineChart className="h-4 w-4" /> },
  { id: 'pie', label: 'Pie Chart', icon: <PieChart className="h-4 w-4" /> },
  { id: 'heatmap', label: 'Map Heatmap', icon: <Flame className="h-4 w-4" /> },
  { id: 'trend', label: 'Trend Analysis', icon: <TrendingUp className="h-4 w-4" /> },
]

type ChartSelectorProps = {
  selected: ChartType | null
  onSelect: (type: ChartType) => void
}

export function ChartSelector({ selected, onSelect }: ChartSelectorProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Chart Types</p>
      <div className="mt-4 space-y-2">
        {chartOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect(option.id)}
            className={`flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-sm transition ${
              selected === option.id
                ? 'border-primary/40 bg-primary/10 text-primary'
                : 'border-slate-200 text-slate-600 hover:border-primary/40 hover:bg-primary/10'
            }`}
          >
            {option.icon}
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
