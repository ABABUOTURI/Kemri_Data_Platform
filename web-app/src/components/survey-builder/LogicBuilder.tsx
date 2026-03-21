'use client'

import type { Question } from '@/store/useSurveyBuilderStore'

type LogicBuilderProps = {
  question: Question
  questions: Question[]
  onChange: (logic: Question['logic'] | undefined) => void
}

export function LogicBuilder({ question, questions, onChange }: LogicBuilderProps) {
  return (
    <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Conditional Logic</p>
        <button
          type="button"
          className="text-xs font-semibold text-primary"
          onClick={() =>
            onChange({
              dependsOnQuestionId: questions[0]?.id ?? '',
              operator: 'equals',
              value: '',
            })
          }
        >
          Add Condition
        </button>
      </div>
      {question.logic && (
        <div className="grid gap-2 sm:grid-cols-3">
          <select
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none"
            value={question.logic.dependsOnQuestionId}
            onChange={(event) =>
              onChange({ ...question.logic, dependsOnQuestionId: event.target.value })
            }
          >
            {questions.map((q) => (
              <option key={q.id} value={q.id}>
                {q.label || 'Untitled'}
              </option>
            ))}
          </select>
          <select
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none"
            value={question.logic.operator}
            onChange={(event) =>
              onChange({
                ...question.logic,
                operator: event.target.value as Question['logic']['operator'],
              })
            }
          >
            <option value="equals">Equals</option>
            <option value="not_equals">Not Equals</option>
            <option value="gt">Greater Than</option>
            <option value="lt">Less Than</option>
          </select>
          <input
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none"
            placeholder="Value"
            value={question.logic.value}
            onChange={(event) => onChange({ ...question.logic, value: event.target.value })}
          />
        </div>
      )}
    </div>
  )
}
