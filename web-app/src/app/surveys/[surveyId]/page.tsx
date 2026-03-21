'use client'

import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'next/navigation'
import { SurveyRenderer, type SurveySchema } from '@/components/survey-runtime/SurveyRenderer'
import { Card } from '@/components/ui/card'

const fallbackSurvey: SurveySchema = {
  id: 'demo-survey',
  title: 'KEMRI Demo Survey',
  status: 'draft',
  sections: [
    {
      id: 'section-1',
      title: 'Respondent Details',
      description: 'Basic participant information.',
      questions: [
        {
          id: 'q1',
          type: 'text',
          label: 'Full Name',
          required: true,
        },
        {
          id: 'q2',
          type: 'dropdown',
          label: 'Department',
          required: true,
          options: ['Influenza', 'Malaria', 'HIV', 'TB'],
        },
      ],
    },
    {
      id: 'section-2',
      title: 'Survey Feedback',
      description: 'Quick feedback for the program.',
      questions: [
        {
          id: 'q3',
          type: 'rating',
          label: 'How satisfied are you with the program?',
          required: true,
        },
        {
          id: 'q4',
          type: 'checkbox',
          label: 'What outcomes did you observe?',
          required: false,
          options: ['Better data quality', 'Faster responses', 'Improved coordination'],
        },
      ],
    },
  ],
  settings: {
    collectRespondentName: true,
    allowAnonymous: false,
    enableGpsCapture: true,
    requireAllQuestions: false,
    expirationDate: '',
    autoSave: true,
  },
}

export default function SurveyRuntimePage() {
  const params = useParams()
  const surveyId = useMemo(() => String(params?.surveyId ?? ''), [params])
  const [survey, setSurvey] = useState<SurveySchema | null>(null)

  useEffect(() => {
    if (!surveyId) return
    const storedId = typeof window !== 'undefined' ? localStorage.getItem('kemri-survey-last') : null
    const lookupId = surveyId === 'latest' ? storedId : surveyId
    if (!lookupId) {
      setSurvey(fallbackSurvey)
      return
    }
    const stored = typeof window !== 'undefined'
      ? localStorage.getItem(`kemri-survey-schema-${lookupId}`)
      : null
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as SurveySchema
        setSurvey(parsed)
        return
      } catch {
        setSurvey(fallbackSurvey)
        return
      }
    }
    setSurvey(fallbackSurvey)
  }, [surveyId])

  if (!survey) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
        Loading survey...
      </div>
    )
  }

  if (survey.status !== 'published') {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-3xl space-y-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">Survey Runtime</p>
            <h1 className="text-2xl font-semibold text-slate-900">{survey.title}</h1>
          </div>
          <Card className="p-6">
            <p className="text-sm text-slate-600">
              This survey is currently <span className="font-semibold">{survey.status ?? 'draft'}</span>. Only
              published surveys can be completed.
            </p>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Survey Runtime
          </p>
          <h1 className="text-2xl font-semibold text-slate-900">{survey.title}</h1>
        </div>
        <Card className="p-6">
          <SurveyRenderer survey={survey} />
        </Card>
      </div>
    </div>
  )
}
