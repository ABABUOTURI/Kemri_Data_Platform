'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'
import { QuestionTypeSelector, type QuestionType } from '@/components/survey-builder/QuestionTypeSelector'
import { ValidationBuilder, type ValidationRules } from '@/components/survey-builder/ValidationBuilder'
import { Plus, Trash } from 'lucide-react'

export type SurveyQuestion = {
  id: number
  question: string
  type: QuestionType
  required: boolean
  options: string[]
  validation: ValidationRules
  conditional?: {
    dependsOnId?: number
    equals?: string
  }
  matrix?: {
    rows: string[]
    columns: string[]
  }
}

type QuestionBuilderProps = {
  open: boolean
  onClose: () => void
  questions: SurveyQuestion[]
  onSave: (questions: SurveyQuestion[]) => void
}

export function QuestionBuilder({ open, onClose, questions, onSave }: QuestionBuilderProps) {
  const [draft, setDraft] = useState<SurveyQuestion[]>(questions)

  useEffect(() => {
    if (open) {
      setDraft(questions)
    }
  }, [open, questions])

  const addQuestion = () => {
    setDraft((prev) => [
      ...prev,
      {
        id: Date.now(),
        question: '',
        type: 'text',
        required: false,
        options: ['Option 1'],
        validation: { required: false },
        conditional: {},
        matrix: { rows: ['Row 1'], columns: ['Column 1'] },
      },
    ])
  }

  const updateQuestion = (id: number, patch: Partial<SurveyQuestion>) => {
    setDraft((prev) => prev.map((q) => (q.id === id ? { ...q, ...patch } : q)))
  }

  const removeQuestion = (id: number) => {
    setDraft((prev) => prev.filter((q) => q.id !== id))
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Question Builder"
      description="Create dynamic questions and validation rules."
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={() => onSave(draft)}>Save Questions</Button>
        </>
      }
    >
      <div className="space-y-4">
        {draft.map((question, index) => (
          <div key={question.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">Question {index + 1}</p>
              <button
                type="button"
                className="text-rose-500 hover:text-rose-600"
                onClick={() => removeQuestion(question.id)}
              >
                <Trash className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-600 sm:col-span-2">
                Question Text
                <input
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  value={question.question}
                  onChange={(event) => updateQuestion(question.id, { question: event.target.value })}
                />
              </label>
              <label className="space-y-2 text-sm text-slate-600">
                Question Type
                <QuestionTypeSelector
                  value={question.type}
                  onChange={(value) => updateQuestion(question.id, { type: value })}
                />
              </label>
              <label className="space-y-2 text-sm text-slate-600">
                Required
                <button
                  type="button"
                  onClick={() =>
                    updateQuestion(question.id, { required: !question.required })
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full border transition ${
                    question.required ? 'border-primary/40 bg-primary' : 'border-slate-200 bg-slate-200'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition ${
                      question.required ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </label>
            </div>

            {['dropdown', 'checkbox', 'radio'].includes(question.type) && (
              <div className="mt-3 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Options
                </p>
                {question.options.map((option, optionIndex) => (
                  <input
                    key={`${question.id}-option-${optionIndex}`}
                    className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    value={option}
                    onChange={(event) => {
                      const updated = [...question.options]
                      updated[optionIndex] = event.target.value
                      updateQuestion(question.id, { options: updated })
                    }}
                  />
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() =>
                    updateQuestion(question.id, {
                      options: [...question.options, `Option ${question.options.length + 1}`],
                    })
                  }
                >
                  <Plus className="h-4 w-4" />
                  Add Option
                </Button>
              </div>
            )}

            {question.type === 'matrix' && (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Rows
                  </p>
                  {question.matrix?.rows.map((row, rowIndex) => (
                    <input
                      key={`${question.id}-row-${rowIndex}`}
                      className="mt-2 h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
                      value={row}
                      onChange={(event) => {
                        const rows = [...(question.matrix?.rows ?? [])]
                        rows[rowIndex] = event.target.value
                        updateQuestion(question.id, { matrix: { rows, columns: question.matrix?.columns ?? [] } })
                      }}
                    />
                  ))}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Columns
                  </p>
                  {question.matrix?.columns.map((col, colIndex) => (
                    <input
                      key={`${question.id}-col-${colIndex}`}
                      className="mt-2 h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
                      value={col}
                      onChange={(event) => {
                        const columns = [...(question.matrix?.columns ?? [])]
                        columns[colIndex] = event.target.value
                        updateQuestion(question.id, { matrix: { rows: question.matrix?.rows ?? [], columns } })
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="mt-3">
              <ValidationBuilder
                type={question.type}
                rules={question.validation}
                onChange={(rules) => updateQuestion(question.id, { validation: rules })}
              />
            </div>

            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Conditional Logic
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <select
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none"
                  value={question.conditional?.dependsOnId ?? ''}
                  onChange={(event) =>
                    updateQuestion(question.id, {
                      conditional: {
                        ...question.conditional,
                        dependsOnId: Number(event.target.value),
                      },
                    })
                  }
                >
                  <option value="">Depends on question</option>
                  {draft.map((q) => (
                    <option key={q.id} value={q.id}>
                      {q.question || 'Untitled Question'}
                    </option>
                  ))}
                </select>
                <input
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none"
                  placeholder="Answer equals..."
                  value={question.conditional?.equals ?? ''}
                  onChange={(event) =>
                    updateQuestion(question.id, {
                      conditional: { ...question.conditional, equals: event.target.value },
                    })
                  }
                />
              </div>
            </div>
          </div>
        ))}

        <Button variant="outline" className="gap-2" onClick={addQuestion}>
          <Plus className="h-4 w-4" />
          Add Question
        </Button>
      </div>
    </Modal>
  )
}
