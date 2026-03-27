'use client'

import { Card } from '@/components/ui/card'

const metrics = [
  { label: 'Incomplete Responses', value: '8%' },
  { label: 'Rejected Responses', value: '3%' },
  { label: 'Avg Review Score', value: '4.6/5' },
]

export function DataQualityCard() {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Data Quality</p>
      <div className="mt-4 space-y-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex items-center justify-between text-sm text-slate-600">
            <span>{metric.label}</span>
            <span className="font-semibold text-slate-900">{metric.value}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
