'use client'

import { useState } from 'react'
import { DndContext, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core'
import { SupervisorSidebar } from '@/components/supervisor/SupervisorSidebar'
import { SupervisorTopbar } from '@/components/supervisor/SupervisorTopbar'
import { BuilderLayout } from '@/components/survey-builder/BuilderLayout'
import { ToolboxPanel } from '@/components/survey-builder/ToolboxPanel'
import { Canvas } from '@/components/survey-builder/Canvas'
import { SettingsPanel } from '@/components/survey-builder/SettingsPanel'
import { Topbar } from '@/components/survey-builder/Topbar'
import { SurveyPreviewModal } from '@/components/survey-builder/SurveyPreviewModal'
import { useSurveyBuilderStore } from '@/store/useSurveyBuilderStore'

export default function SupervisorSurveyCreatePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [previewMode, setPreviewMode] = useState(false)
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }))

  const {
    surveyTitle,
    sections,
    selectedQuestionId,
    selectedSectionId,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    moveQuestion,
    reorderSections,
    selectQuestion,
    selectSection,
    updateSurveyTitle,
    updateSection,
    deleteSection,
    surveySettings,
    updateSurveySettings,
    addSection,
    addSectionAt,
    addQuestionAt,
    allSectionsCollapsed,
    toggleAllSections,
    updateSurveyStatus,
    surveyStatus,
  } = useSurveyBuilderStore()

  const allQuestions = sections.flatMap((section) => section.questions)
  const selectedQuestion = allQuestions.find((q) => q.id === selectedQuestionId)
  const selectedSection = sections.find((section) => section.id === selectedSectionId)

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over) return

    const fromToolbox = active.data.current?.from === 'toolbox'
    if (fromToolbox && String(over.id).startsWith('section-header-')) {
      const type = active.data.current?.type as string
      const sectionId = String(over.id).replace('section-header-', '')
      const sectionIndex = sections.findIndex((section) => section.id === sectionId)
      if (type === 'section') {
        addSectionAt(Math.max(0, sectionIndex))
        return
      }
      addQuestionAt(sectionId, type === 'divider' ? 'divider' : type, 0)
      return
    }

    if (fromToolbox && String(over.id).startsWith('section-')) {
      const type = active.data.current?.type as string
      const sectionId = String(over.id).replace('section-', '')
      if (type === 'section') {
        addSection()
      } else if (type === 'divider') {
        addQuestion(sectionId, 'divider')
      } else {
        addQuestion(sectionId, type)
      }
      return
    }

    if (fromToolbox && over.id === 'canvas-dropzone') {
      const type = active.data.current?.type as string
      if (type === 'section') {
        addSection()
        return
      }
      const newSectionId = sections.length === 0 ? addSection() : sections[0].id
      addQuestion(newSectionId, type)
      return
    }

    const activeType = active.data.current?.type
    if (activeType === 'section' && active.id !== over.id) {
      const oldIndex = sections.findIndex((section) => section.id === active.id)
      const newIndex = sections.findIndex((section) => section.id === over.id)
      if (oldIndex >= 0 && newIndex >= 0) {
        reorderSections(oldIndex, newIndex)
      }
      return
    }

    if (activeType === 'question') {
      const sourceSectionId = active.data.current?.sectionId as string
      const overSectionId =
        typeof over.id === 'string' && over.id.startsWith('section-')
          ? over.id.replace('section-', '')
          : (over.data.current?.sectionId as string)

      if (!sourceSectionId || !overSectionId) return

      const sourceSection = sections.find((section) => section.id === sourceSectionId)
      const destSection = sections.find((section) => section.id === overSectionId)
      if (!sourceSection || !destSection) return

      const fromIndex = sourceSection.questions.findIndex((q) => q.id === active.id)
      let toIndex = destSection.questions.findIndex((q) => q.id === over.id)
      if (toIndex === -1) {
        toIndex = destSection.questions.length
      }

      if (fromIndex >= 0) {
        moveQuestion(sourceSectionId, overSectionId, fromIndex, toIndex)
      }
    }
  }

  const handleSave = () => {
    const payload = {
      id: crypto.randomUUID(),
      title: surveyTitle,
      status: surveyStatus,
      sections: sections.map((section) => ({
        id: section.id,
        title: section.title,
        description: section.description,
        questions: section.questions,
      })),
      settings: surveySettings,
    }
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(`kemri-survey-schema-${payload.id}`, JSON.stringify(payload))
        localStorage.setItem('kemri-survey-last', payload.id)
      } catch {
        // ignore storage errors
      }
    }
    // eslint-disable-next-line no-console
    console.log(JSON.stringify(payload, null, 2))
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <SupervisorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 bg-slate-900/30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-slate-50">
        <SupervisorTopbar
          userName="John Doe"
          department="Epidemiology"
          notifications={1}
          notificationsList={[{ title: 'Survey builder ready.', time: 'Just now' }]}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <Topbar
          title={surveyTitle}
          onTitleChange={updateSurveyTitle}
          onSave={handleSave}
          onPreview={() => setPreviewOpen(true)}
          previewMode={previewMode}
          onTogglePreviewMode={() => setPreviewMode((prev) => !prev)}
        />

        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600"
                onClick={() => toggleAllSections(!allSectionsCollapsed)}
              >
                {allSectionsCollapsed ? 'Expand All Sections' : 'Collapse All Sections'}
              </button>
              <select
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
                value={surveyStatus}
                onChange={(event) => updateSurveyStatus(event.target.value as typeof surveyStatus)}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div className="text-xs text-slate-500">Status: {surveyStatus}</div>
          </div>
          <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
            <BuilderLayout
              left={
                <ToolboxPanel
                  onAdd={(type) => {
                    if (type === 'section') {
                      addSection()
                      return
                    }
                    const targetSectionId = sections[0]?.id ?? addSection()
                    addQuestion(targetSectionId, type)
                  }}
                />
              }
              center={
                <Canvas
                  sections={sections}
                  selectedSectionId={selectedSectionId}
                  selectedQuestionId={selectedQuestionId}
                  onSelectSection={selectSection}
                  onSelectQuestion={selectQuestion}
                  onDeleteQuestion={deleteQuestion}
                  onToggleRequired={(id) =>
                    updateQuestion(id, {
                      required: !(allQuestions.find((q) => q.id === id)?.required ?? false),
                    })
                  }
                  onAddQuestion={(sectionId, type) => addQuestion(sectionId, type)}
                  onDeleteSection={deleteSection}
                  onUpdateSection={updateSection}
                  previewMode={previewMode}
                  collapseAll={allSectionsCollapsed}
                />
              }
              right={
                <SettingsPanel
                  question={selectedQuestion}
                  section={selectedSection}
                  surveySettings={surveySettings}
                  onChangeQuestion={(patch) => {
                    if (!selectedQuestion) return
                    updateQuestion(selectedQuestion.id, patch)
                  }}
                  onChangeSection={(patch) => {
                    if (!selectedSection) return
                    updateSection(selectedSection.id, patch)
                  }}
                  onChangeSurveySettings={updateSurveySettings}
                  questionsPool={allQuestions}
                />
              }
            />
          </DndContext>
        </div>
      </div>

      <SurveyPreviewModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        survey={{
          title: surveyTitle,
          supervisor: 'John Doe',
          department: 'Epidemiology',
          questions: allQuestions.map((q) => ({ id: q.id, label: q.label })),
        }}
      />
    </div>
  )
}
