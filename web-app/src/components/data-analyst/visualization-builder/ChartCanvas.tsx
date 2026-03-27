'use client'

import { Card } from '@/components/ui/card'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import type { ChartType } from '@/components/data-analyst/visualization-builder/ChartSelector'

type ChartCanvasProps = {
  chartType: ChartType | null
  data: any[]
  xKey: string
  yKey: string
  color: string
  showLegend: boolean
  showLabels: boolean
}

export function ChartCanvas({
  chartType,
  data,
  xKey,
  yKey,
  color,
  showLegend,
  showLabels,
}: ChartCanvasProps) {
  if (!chartType) {
    return (
      <Card className="flex h-full items-center justify-center rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
        Select a chart and configure fields.
      </Card>
    )
  }

  return (
    <Card className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' && (
            <BarChart data={data}>
              <XAxis dataKey={xKey} tickLine={false} axisLine />
              <YAxis tickLine={false} axisLine />
              <Tooltip />
              <Bar dataKey={yKey} fill={color} radius={[6, 6, 0, 0]} />
            </BarChart>
          )}
          {chartType === 'line' && (
            <LineChart data={data}>
              <XAxis dataKey={xKey} tickLine={false} axisLine />
              <YAxis tickLine={false} axisLine />
              <Tooltip />
              <Line type="monotone" dataKey={yKey} stroke={color} strokeWidth={2} />
            </LineChart>
          )}
          {chartType === 'trend' && (
            <LineChart data={data}>
              <XAxis dataKey={xKey} tickLine={false} axisLine />
              <YAxis tickLine={false} axisLine />
              <Tooltip />
              <Line type="monotone" dataKey={yKey} stroke={color} strokeWidth={2} />
            </LineChart>
          )}
          {chartType === 'pie' && (
            <PieChart>
              <Pie data={data} dataKey={yKey} nameKey={xKey} innerRadius={50} outerRadius={80} label={showLabels}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          )}
          {chartType === 'heatmap' && (
            <div className="flex h-full items-center justify-center text-sm text-slate-500">
              Heatmap preview (mock GPS visualization)
            </div>
          )}
        </ResponsiveContainer>
      </div>
      {showLegend && (
        <div className="mt-3 text-xs text-slate-500">Legend enabled (mock)</div>
      )}
    </Card>
  )
}
