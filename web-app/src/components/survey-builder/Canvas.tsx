'use client'

import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import type { Section } from '@/store/useSurveyBuilderStore'
import { SectionBlock } from '@/components/survey-builder/SectionBlock'

type CanvasProps = {
  sections: Section[]
  selectedSectionId: string | null
  selectedQuestionId: string | null
  onSelectSection: (id: string) => void
  onSelectQuestion: (id: string) => void
  onDeleteQuestion: (id: string) => void
  onToggleRequired: (id: string) => void
  onAddQuestion: (sectionId: string, type: string) => void
  onDeleteSection: (sectionId: string) => void
  onUpdateSection: (sectionId: string, data: Partial<Section>) => void
  previewMode: boolean
  collapseAll: boolean
}

export function Canvas({
  sections,
  selectedSectionId,
  selectedQuestionId,
  onSelectSection,
  onSelectQuestion,
  onDeleteQuestion,
  onToggleRequired,
  onAddQuestion,
  onDeleteSection,
  onUpdateSection,
  previewMode,
  collapseAll,
}: CanvasProps) {
  const { setNodeRef, isOver } = useDroppable({ id: 'canvas-dropzone' })

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-semibold text-slate-900">Builder Canvas</p>
        <p className="text-xs text-slate-500">Drag questions here to build your survey.</p>
      </div>
      <div
        ref={setNodeRef}
        className={`min-h-[320px] rounded-xl border-2 border-dashed p-4 transition ${
          isOver ? 'border-primary/40 bg-primary/5' : 'border-slate-200 bg-slate-50'
        }`}
      >
        {sections.length === 0 ? (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            Start by adding a section or question.
          </div>
        ) : (
          <SortableContext items={sections.map((section) => section.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-4">
              {sections.map((section) => (
                <SectionBlock
                  key={section.id}
                  section={section}
                  isSelected={selectedSectionId === section.id}
                  selectedQuestionId={selectedQuestionId}
                  onSelectSection={() => onSelectSection(section.id)}
                  onSelectQuestion={onSelectQuestion}
                  onDeleteQuestion={onDeleteQuestion}
                  onToggleRequired={onToggleRequired}
                  onAddQuestion={onAddQuestion}
                  onDeleteSection={() => onDeleteSection(section.id)}
                  onUpdateSection={(data) => onUpdateSection(section.id, data)}
                  previewMode={previewMode}
                  collapsedOverride={collapseAll}
                />
              ))}
            </div>
          </SortableContext>
        )}
      </div>
    </div>
  )
}
