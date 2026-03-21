'use client'

import { useMemo } from 'react'
import type { Question, Section, SurveySettings } from '@/store/useSurveyBuilderStore'
import { useSurveyRuntimeStore } from '@/store/useSurveyRuntimeStore'
import { ProgressBar } from '@/components/survey-runtime/ProgressBar'
import { SectionView } from '@/components/survey-runtime/SectionView'
import { NavigationControls } from '@/components/survey-runtime/NavigationControls'

export type SurveySchema = {
  id: string
  title: string
  status?: 'draft' | 'published'
  sections: Section[]
  settings?: SurveySettings
}

type SurveyRendererProps = {
  survey: SurveySchema
}

const isEmptyValue = (value: any) => {
  if (value === null || value === undefined) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}

const evaluateLogic = (question: Question, responses: Record<string, any>) => {
  if (!question.logic) return true
  const { dependsOnQuestionId, operator, value } = question.logic
  const currentValue = responses[dependsOnQuestionId]
  if (currentValue === undefined || currentValue === null) return false

  const compareValue = typeof value === 'number' ? Number(value) : value

  switch (operator) {
    case 'equals':
      if (Array.isArray(currentValue)) return currentValue.includes(value)
      return currentValue === compareValue
    case 'not_equals':
      if (Array.isArray(currentValue)) return !currentValue.includes(value)
      return currentValue !== compareValue
    case 'gt':
      return Number(currentValue) > Number(compareValue)
    case 'lt':
      return Number(currentValue) < Number(compareValue)
    default:
      return true
  }
}

const validateQuestion = (
  question: Question,
  value: any,
  requireAll: boolean
): string | null => {
  const isRequired = requireAll || question.required
  if (isRequired) {
    if (question.type === 'matrix') {
      const rows = question.matrix?.rows ?? []
      const isCheckbox = question.matrix?.inputType === 'checkbox'
      const matrixValue = value ?? {}
      const missingRow = rows.some((row) => {
        const rowValue = matrixValue[row]
        if (isCheckbox) {
          return !Array.isArray(rowValue) || rowValue.length === 0
        }
        return !rowValue
      })
      if (missingRow) return 'Please complete all rows.'
    } else if (isEmptyValue(value)) {
      return 'This field is required.'
    }
  }

  if (question.type === 'number' && value !== '' && value !== undefined) {
    const numeric = Number(value)
    if (question.validation?.min !== undefined && numeric < question.validation.min) {
      return `Minimum value is ${question.validation.min}.`
    }
    if (question.validation?.max !== undefined && numeric > question.validation.max) {
      return `Maximum value is ${question.validation.max}.`
    }
  }

  return null
}

export function SurveyRenderer({ survey }: SurveyRendererProps) {
  const {
    currentSectionIndex,
    responses,
    errors,
    setAnswer,
    nextSection,
    prevSection,
    setErrors,
    submitSurvey,
  } = useSurveyRuntimeStore()

  const section = survey.sections[currentSectionIndex]
  const totalSections = survey.sections.length
  const requireAll = survey.settings?.requireAllQuestions ?? false

  const visibleQuestions = useMemo(() => {
    if (!section) return []
    return section.questions.filter((question) => evaluateLogic(question, responses))
  }, [section, responses])

  const handleNext = () => {
    if (!section) return
    const nextErrors: Record<string, string> = {}
    visibleQuestions.forEach((question) => {
      const message = validateQuestion(question, responses[question.id], requireAll)
      if (message) nextErrors[question.id] = message
    })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      nextSection()
    }
  }

  const handleSubmit = () => {
    if (!section) return
    const nextErrors: Record<string, string> = {}
    visibleQuestions.forEach((question) => {
      const message = validateQuestion(question, responses[question.id], requireAll)
      if (message) nextErrors[question.id] = message
    })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      submitSurvey(survey.id)
    }
  }

  if (!section) {
    return <div className="text-sm text-slate-500">No survey sections available.</div>
  }

  return (
    <div className="space-y-6">
      <ProgressBar current={currentSectionIndex} total={totalSections} />

      <SectionView
        section={section}
        questions={visibleQuestions}
        responses={responses}
        errors={errors}
        onAnswer={setAnswer}
      />

      <NavigationControls
        isFirst={currentSectionIndex === 0}
        isLast={currentSectionIndex === totalSections - 1}
        onPrev={prevSection}
        onNext={handleNext}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
