'use client'

import { Card } from '@/components/ui/card'

type CleaningStep = {
  id: string
  name: string
  column: string
  timestamp: string
}

type CleaningStepsProps = {
  steps: CleaningStep[]
}

export function CleaningSteps({ steps }: CleaningStepsProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">Cleaning Steps</p>
      <div className="mt-4 space-y-3 text-xs text-slate-600">
        {steps.length === 0 ? (
          <p>No steps applied yet.</p>
        ) : (
          steps.map((step) => (
            <div key={step.id} className="rounded-lg border border-slate-200 p-3">
              <p className="text-sm font-semibold text-slate-800">{step.name}</p>
              <p className="text-xs text-slate-500">Column: {step.column}</p>
              <p className="text-xs text-slate-400">{step.timestamp}</p>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
