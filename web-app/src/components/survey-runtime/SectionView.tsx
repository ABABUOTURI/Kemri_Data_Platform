'use client'

import type { Question, Section } from '@/store/useSurveyBuilderStore'
import { QuestionRenderer } from '@/components/survey-runtime/QuestionRenderer'

type SectionViewProps = {
  section: Section
  questions: Question[]
  responses: Record<string, any>
  errors: Record<string, string>
  onAnswer: (questionId: string, value: any) => void
}

export function SectionView({ section, questions, responses, errors, onAnswer }: SectionViewProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">{section.title}</h2>
        {section.description && <p className="text-sm text-slate-500">{section.description}</p>}
      </div>

      <div className="space-y-4">
        {questions.map((question) => (
          <QuestionRenderer
            key={question.id}
            question={question}
            value={responses[question.id]}
            error={errors[question.id]}
            onChange={(value) => onAnswer(question.id, value)}
          />
        ))}
      </div>
    </div>
  )
}
