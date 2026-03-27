'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

type Anomaly = {
  title: string
  description: string
  severity: 'high' | 'medium' | 'low'
}

const severityStyles: Record<Anomaly['severity'], { label: string; variant: 'destructive' | 'warning' | 'info' }> = {
  high: { label: 'High', variant: 'destructive' },
  medium: { label: 'Medium', variant: 'warning' },
  low: { label: 'Low', variant: 'info' },
}

type AnomalyListProps = {
  anomalies: Anomaly[]
}

export function AnomalyList({ anomalies }: AnomalyListProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Anomaly Detection</p>
      <div className="mt-4 space-y-3">
        {anomalies.map((anomaly) => (
          <div key={anomaly.title} className="rounded-lg border border-slate-200 p-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-800">{anomaly.title}</p>
              <Badge variant={severityStyles[anomaly.severity].variant}>
                {severityStyles[anomaly.severity].label}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-slate-500">{anomaly.description}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
