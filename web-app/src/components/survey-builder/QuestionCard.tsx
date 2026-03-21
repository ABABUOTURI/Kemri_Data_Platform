'use client'

import { CSS } from '@dnd-kit/utilities'
import { useSortable } from '@dnd-kit/sortable'
import { GripVertical, Pencil, Trash, GitBranch } from 'lucide-react'
import type { Question } from '@/store/useSurveyBuilderStore'

type QuestionCardProps = {
  question: Question
  sectionId: string
  isSelected: boolean
  onSelect: () => void
  onDelete: () => void
  onToggleRequired: () => void
  onDuplicate?: () => void
}

export function QuestionCard({
  question,
  sectionId,
  isSelected,
  onSelect,
  onDelete,
  onToggleRequired,
  onDuplicate,
}: QuestionCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: question.id,
    data: { type: 'question', sectionId },
  })

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`rounded-xl border p-4 shadow-sm transition ${
        isSelected ? 'border-primary/40 bg-primary/5' : 'border-slate-200 bg-white'
      }`}
      onClick={onSelect}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-900">{question.label}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="rounded-full border border-slate-200 px-2 py-0.5">{question.type}</span>
            {question.required && (
              <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-amber-700">
                Required
              </span>
            )}
            {question.logic && (
              <span className="rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-sky-700">
                Logic
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-slate-300"
            onClick={(event) => {
              event.stopPropagation()
              onToggleRequired()
            }}
            aria-label="Toggle required"
          >
            <span className="text-xs font-semibold">{question.required ? 'Req' : 'Opt'}</span>
          </button>
          {onDuplicate && (
            <button
              type="button"
              className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-slate-300"
              onClick={(event) => {
                event.stopPropagation()
                onDuplicate()
              }}
              aria-label="Duplicate"
            >
              <GitBranch className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-slate-300"
            onClick={(event) => {
              event.stopPropagation()
              onSelect()
            }}
            aria-label="Edit"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-200 p-2 text-rose-500 transition hover:border-rose-200"
            onClick={(event) => {
              event.stopPropagation()
              onDelete()
            }}
            aria-label="Delete"
          >
            <Trash className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-slate-300"
            {...attributes}
            {...listeners}
            onClick={(event) => event.stopPropagation()}
            aria-label="Drag handle"
          >
            <GripVertical className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
