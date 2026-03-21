'use client'

import { useEffect, useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import type { Question, Section, SurveySettings } from '@/store/useSurveyBuilderStore'
import { LogicBuilder } from '@/components/survey-builder/LogicBuilder'
import { SurveySettingsPanel } from '@/components/survey-builder/SurveySettings'

type SettingsPanelProps = {
  question: Question | undefined
  section: Section | undefined
  surveySettings: SurveySettings
  onChangeQuestion: (patch: Partial<Question>) => void
  onChangeSection: (patch: Partial<Section>) => void
  onChangeSurveySettings: (patch: Partial<SurveySettings>) => void
  questionsPool: Question[]
}

export function SettingsPanel({
  question,
  section,
  surveySettings,
  onChangeQuestion,
  onChangeSection,
  onChangeSurveySettings,
  questionsPool,
}: SettingsPanelProps) {
  const labelRef = useRef<HTMLInputElement | null>(null)
  const [tab, setTab] = useState<'item' | 'survey'>('item')

  useEffect(() => {
    if (question) {
      labelRef.current?.focus()
    }
  }, [question?.id])

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-semibold text-slate-900">Settings</p>
        <p className="text-xs text-slate-500">Edit item or survey configuration.</p>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('item')}
          className={`rounded-lg px-3 py-1 text-xs font-semibold ${
            tab === 'item' ? 'bg-primary/10 text-primary' : 'text-slate-500'
          }`}
        >
          Item Settings
        </button>
        <button
          type="button"
          onClick={() => setTab('survey')}
          className={`rounded-lg px-3 py-1 text-xs font-semibold ${
            tab === 'survey' ? 'bg-primary/10 text-primary' : 'text-slate-500'
          }`}
        >
          Survey Settings
        </button>
      </div>

      {tab === 'survey' && (
        <SurveySettingsPanel settings={surveySettings} onChange={onChangeSurveySettings} />
      )}

      {tab === 'item' && !question && !section && (
        <div className="text-sm text-slate-500">Select a section or question to configure.</div>
      )}

      {tab === 'item' && section && (
        <div className="space-y-3">
          <label className="space-y-2 text-sm text-slate-600">
            Section Title
            <Input
              value={section.title}
              onChange={(event) => onChangeSection({ title: event.target.value })}
            />
          </label>
          <label className="space-y-2 text-sm text-slate-600">
            Description
            <textarea
              className="min-h-[80px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              value={section.description ?? ''}
              onChange={(event) => onChangeSection({ description: event.target.value })}
            />
          </label>
        </div>
      )}

      {tab === 'item' && question && (
        <>
          <label className="space-y-2 text-sm text-slate-600">
            Label
            <Input
              ref={labelRef}
              value={question.label}
              onChange={(event) => onChangeQuestion({ label: event.target.value })}
            />
          </label>
          <label className="space-y-2 text-sm text-slate-600">
            Description
            <textarea
              className="min-h-[80px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              value={question.description ?? ''}
              onChange={(event) => onChangeQuestion({ description: event.target.value })}
            />
          </label>
          <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
            <div>
              <p className="text-sm font-medium text-slate-700">Required</p>
              <p className="text-xs text-slate-500">Must be answered</p>
            </div>
            <button
              type="button"
              onClick={() => onChangeQuestion({ required: !question.required })}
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
          </div>

          {['dropdown', 'radio', 'checkbox', 'multi-select'].includes(question.type) && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-700">Options</p>
              {(question.options ?? []).map((option, index) => (
                <div key={`${question.id}-option-${index}`} className="flex items-center gap-2">
                  <Input
                    value={option}
                    onChange={(event) => {
                      const updated = [...(question.options ?? [])]
                      updated[index] = event.target.value
                      onChangeQuestion({ options: updated })
                    }}
                  />
                  <button
                    type="button"
                    className="text-xs font-semibold text-rose-500"
                    onClick={() => {
                      const updated = [...(question.options ?? [])].filter((_, i) => i !== index)
                      onChangeQuestion({ options: updated })
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="text-xs font-semibold text-primary"
                onClick={() => onChangeQuestion({ options: [...(question.options ?? []), 'New option'] })}
              >
                + Add option
              </button>
            </div>
          )}

          {question.type === 'number' && (
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-600">
                Min
                <Input
                  type="number"
                  value={question.validation?.min ?? ''}
                  onChange={(event) =>
                    onChangeQuestion({
                      validation: { ...question.validation, min: Number(event.target.value) },
                    })
                  }
                />
              </label>
              <label className="space-y-2 text-sm text-slate-600">
                Max
                <Input
                  type="number"
                  value={question.validation?.max ?? ''}
                  onChange={(event) =>
                    onChangeQuestion({
                      validation: { ...question.validation, max: Number(event.target.value) },
                    })
                  }
                />
              </label>
            </div>
          )}

          {question.type === 'matrix' && (
            <div className="space-y-3">
              <label className="space-y-2 text-sm text-slate-600">
                Matrix Input Type
                <select
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  value={question.matrix?.inputType ?? 'radio'}
                  onChange={(event) =>
                    onChangeQuestion({
                      matrix: {
                        rows: question.matrix?.rows ?? [],
                        columns: question.matrix?.columns ?? [],
                        inputType: event.target.value as 'radio' | 'checkbox',
                      },
                    })
                  }
                >
                  <option value="radio">Single choice per row</option>
                  <option value="checkbox">Multiple choice per row</option>
                </select>
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-700">Row Labels</p>
                  {(question.matrix?.rows ?? []).map((row, index) => (
                    <div key={`${question.id}-row-${index}`} className="flex items-center gap-2">
                      <Input
                        value={row}
                        onChange={(event) => {
                          const rows = [...(question.matrix?.rows ?? [])]
                          rows[index] = event.target.value
                          onChangeQuestion({
                            matrix: {
                              rows,
                              columns: question.matrix?.columns ?? [],
                              inputType: question.matrix?.inputType ?? 'radio',
                            },
                          })
                        }}
                      />
                      <button
                        type="button"
                        className="text-xs font-semibold text-rose-500"
                        onClick={() => {
                          const rows = [...(question.matrix?.rows ?? [])].filter((_, i) => i !== index)
                          onChangeQuestion({
                            matrix: {
                              rows,
                              columns: question.matrix?.columns ?? [],
                              inputType: question.matrix?.inputType ?? 'radio',
                            },
                          })
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="text-xs font-semibold text-primary"
                    onClick={() =>
                      onChangeQuestion({
                        matrix: {
                          rows: [...(question.matrix?.rows ?? []), `Row ${((question.matrix?.rows ?? []).length) + 1}`],
                          columns: question.matrix?.columns ?? [],
                          inputType: question.matrix?.inputType ?? 'radio',
                        },
                      })
                    }
                  >
                    + Add row
                  </button>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-slate-700">Column Labels</p>
                  {(question.matrix?.columns ?? []).map((column, index) => (
                    <div key={`${question.id}-col-${index}`} className="flex items-center gap-2">
                      <Input
                        value={column}
                        onChange={(event) => {
                          const columns = [...(question.matrix?.columns ?? [])]
                          columns[index] = event.target.value
                          onChangeQuestion({
                            matrix: {
                              rows: question.matrix?.rows ?? [],
                              columns,
                              inputType: question.matrix?.inputType ?? 'radio',
                            },
                          })
                        }}
                      />
                      <button
                        type="button"
                        className="text-xs font-semibold text-rose-500"
                        onClick={() => {
                          const columns = [...(question.matrix?.columns ?? [])].filter((_, i) => i !== index)
                          onChangeQuestion({
                            matrix: {
                              rows: question.matrix?.rows ?? [],
                              columns,
                              inputType: question.matrix?.inputType ?? 'radio',
                            },
                          })
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="text-xs font-semibold text-primary"
                    onClick={() =>
                      onChangeQuestion({
                        matrix: {
                          rows: question.matrix?.rows ?? [],
                          columns: [...(question.matrix?.columns ?? []), `Column ${((question.matrix?.columns ?? []).length) + 1}`],
                          inputType: question.matrix?.inputType ?? 'radio',
                        },
                      })
                    }
                  >
                    + Add column
                  </button>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-2 text-sm text-slate-600">
                  Min Responses
                  <Input
                    type="number"
                    value={question.validation?.min ?? ''}
                    onChange={(event) =>
                      onChangeQuestion({
                        validation: {
                          ...question.validation,
                          min: Number(event.target.value),
                        },
                      })
                    }
                  />
                </label>
                <label className="space-y-2 text-sm text-slate-600">
                  Max Responses
                  <Input
                    type="number"
                    value={question.validation?.max ?? ''}
                    onChange={(event) =>
                      onChangeQuestion({
                        validation: {
                          ...question.validation,
                          max: Number(event.target.value),
                        },
                      })
                    }
                  />
                </label>
              </div>
            </div>
          )}

          {question.type === 'text' && (
            <label className="space-y-2 text-sm text-slate-600">
              Placeholder
              <Input
                value={question.placeholder ?? ''}
                onChange={(event) => onChangeQuestion({ placeholder: event.target.value })}
              />
            </label>
          )}

          <LogicBuilder
            question={question}
            questions={questionsPool.filter((item) => item.id !== question.id)}
            onChange={(logic) => onChangeQuestion({ logic })}
          />
        </>
      )}
    </div>
  )
}
