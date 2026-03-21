'use client'

import { useState } from 'react'
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import { ChevronDown, ChevronRight, GripVertical, Plus, Trash } from 'lucide-react'
import type { Section } from '@/store/useSurveyBuilderStore'
import { QuestionCard } from '@/components/survey-builder/QuestionCard'

type SectionBlockProps = {
  section: Section
  isSelected: boolean
  selectedQuestionId: string | null
  onSelectSection: () => void
  onSelectQuestion: (id: string) => void
  onDeleteQuestion: (id: string) => void
  onToggleRequired: (id: string) => void
  onAddQuestion: (sectionId: string, type: string) => void
  onDeleteSection: () => void
  onUpdateSection: (data: Partial<Section>) => void
  previewMode: boolean
  collapsedOverride?: boolean
}

export function SectionBlock({
  section,
  isSelected,
  selectedQuestionId,
  onSelectSection,
  onSelectQuestion,
  onDeleteQuestion,
  onToggleRequired,
  onAddQuestion,
  onDeleteSection,
  onUpdateSection,
  previewMode,
  collapsedOverride,
}: SectionBlockProps) {
  const [collapsed, setCollapsed] = useState(false)
  const { setNodeRef, isOver } = useDroppable({ id: `section-${section.id}` })
  const { setNodeRef: setHeaderRef } = useDroppable({ id: `section-header-${section.id}` })
  const { attributes, listeners, setNodeRef: setSortableRef, transform, transition } = useSortable({
    id: section.id,
    data: { type: 'section' },
  })

  const isCollapsed = collapsedOverride ?? collapsed

  return (
    <div
      ref={setSortableRef}
      style={{ transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined, transition }}
      className={`rounded-xl border p-4 shadow-sm transition ${
        isSelected ? 'border-primary/40 bg-primary/5' : 'border-slate-200 bg-white'
      }`}
      onClick={onSelectSection}
    >
      <div ref={setHeaderRef} className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2">
          {!previewMode && (
            <button
              type="button"
              className="mt-1 text-slate-400"
              {...attributes}
              {...listeners}
              aria-label="Drag section"
            >
              <GripVertical className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            className="mt-1 text-slate-500"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label="Toggle section"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          <div>
            <input
              className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none"
              value={section.title}
              onChange={(event) => onUpdateSection({ title: event.target.value })}
              onFocus={onSelectSection}
              disabled={previewMode}
            />
            <input
              className="mt-1 w-full bg-transparent text-xs text-slate-500 outline-none"
              value={section.description ?? ''}
              onChange={(event) => onUpdateSection({ description: event.target.value })}
              onFocus={onSelectSection}
              placeholder="Section description"
              disabled={previewMode}
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!previewMode && (
            <button
              type="button"
              className="flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600"
              onClick={() => onAddQuestion(section.id, 'text')}
            >
              <Plus className="h-3 w-3" />
              Add question
            </button>
          )}
          <button
            type="button"
            className="rounded-lg border border-slate-200 p-2 text-rose-500"
            onClick={onDeleteSection}
            aria-label="Delete section"
          >
            <Trash className="h-4 w-4" />
          </button>
        </div>
      </div>

      {!isCollapsed && !previewMode && (
        <div
          ref={setNodeRef}
          className={`mt-3 space-y-3 rounded-xl border-2 border-dashed p-3 transition ${
            isOver ? 'border-primary/40 bg-primary/5' : 'border-slate-200 bg-slate-50'
          }`}
        >
          {section.questions.length === 0 ? (
            <div className="text-sm text-slate-500">
              Drop questions here or click &quot;Add question&quot;.
            </div>
          ) : (
            <SortableContext items={section.questions.map((q) => q.id)} strategy={verticalListSortingStrategy}>
              <div className="space-y-3">
                {section.questions.map((question) => (
                  <QuestionCard
                    key={question.id}
                    question={question}
                    sectionId={section.id}
                    isSelected={selectedQuestionId === question.id}
                    onSelect={() => {
                      onSelectSection()
                      onSelectQuestion(question.id)
                    }}
                    onDelete={() => onDeleteQuestion(question.id)}
                    onToggleRequired={() => onToggleRequired(question.id)}
                    onDuplicate={() => onAddQuestion(section.id, question.type)}
                  />
                ))}
              </div>
            </SortableContext>
          )}
        </div>
      )}

      {!isCollapsed && previewMode && (
        <div className="mt-3 space-y-3">
          {section.questions.map((question) => (
            <div key={question.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold text-slate-900">{question.label}</p>
              <p className="text-xs text-slate-500">{question.description}</p>
              <div className="mt-3">
                {question.type === 'text' && (
                  <input
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700"
                    placeholder={question.placeholder ?? ''}
                    disabled
                  />
                )}
                {question.type === 'paragraph' && (
                  <textarea
                    className="min-h-[90px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
                    disabled
                  />
                )}
                {question.type === 'number' && (
                  <input
                    type="number"
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700"
                    disabled
                  />
                )}
                {['dropdown', 'radio', 'checkbox', 'multi-select'].includes(question.type) && (
                  <div className="space-y-2 text-sm text-slate-600">
                    {(question.options ?? []).map((option) => (
                      <label key={option} className="flex items-center gap-2">
                        <input type="checkbox" disabled />
                        {option}
                      </label>
                    ))}
                  </div>
                )}
                {['gps', 'image', 'audio', 'video'].includes(question.type) && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
                    {question.type.toUpperCase()} capture field
                  </div>
                )}
                {question.type === 'rating' && (
                  <div className="flex gap-1 text-slate-300">★★★★★</div>
                )}
                {question.type === 'matrix' && (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-xs text-slate-600">
                      <thead>
                        <tr>
                          <th className="border border-slate-200 p-2"></th>
                          {(question.matrix?.columns ?? []).map((col) => (
                            <th key={col} className="border border-slate-200 p-2">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {(question.matrix?.rows ?? []).map((row) => (
                          <tr key={row}>
                            <td className="border border-slate-200 p-2">{row}</td>
                            {(question.matrix?.columns ?? []).map((col) => (
                              <td key={col} className="border border-slate-200 p-2 text-center">
                                <input
                                  type={question.matrix?.inputType === 'checkbox' ? 'checkbox' : 'radio'}
                                  name={`${question.id}-${row}`}
                                  disabled
                                  className="h-3 w-3"
                                />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {question.type === 'divider' && (
                  <div className="my-3 border-t border-dashed border-slate-300" />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
