'use client'

import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import type { SurveySchema, ResponseDetails } from '@/store/useResponseDetailsStore'
import { QuestionAnswer } from '@/components/response-details/QuestionAnswer'

type SectionRendererProps = {
  section: SurveySchema['sections'][number]
  responses: ResponseDetails['responses']
}

export function SectionRenderer({ section, responses }: SectionRendererProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <button
        type="button"
        onClick={() => setCollapsed((prev) => !prev)}
        className="flex w-full items-start justify-between gap-2 text-left"
      >
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{section.title}</h2>
          {section.description && <p className="text-sm text-slate-500">{section.description}</p>}
        </div>
        {collapsed ? (
          <ChevronRight className="mt-1 h-4 w-4 text-slate-500" />
        ) : (
          <ChevronDown className="mt-1 h-4 w-4 text-slate-500" />
        )}
      </button>

      {!collapsed && (
        <div className="mt-4 space-y-3">
          {section.questions.map((question) => (
            <QuestionAnswer key={question.id} question={question} answer={responses[question.id]} />
          ))}
        </div>
      )}
    </div>
  )
}
