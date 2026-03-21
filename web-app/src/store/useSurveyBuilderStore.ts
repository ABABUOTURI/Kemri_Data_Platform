'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type Question = {
  id: string
  type: string
  label: string
  description?: string
  required: boolean
  placeholder?: string
  options?: string[]
  matrix?: {
    rows: string[]
    columns: string[]
    inputType?: 'radio' | 'checkbox'
  }
  validation?: {
    min?: number
    max?: number
  }
  logic?: {
    dependsOnQuestionId: string
    operator: 'equals' | 'not_equals' | 'gt' | 'lt'
    value: string | number
  }
}

export type Section = {
  id: string
  title: string
  description?: string
  questions: Question[]
}

export type SurveySettings = {
  collectRespondentName: boolean
  allowAnonymous: boolean
  enableGpsCapture: boolean
  requireAllQuestions: boolean
  expirationDate: string
  autoSave: boolean
}

type SurveyBuilderState = {
  surveyTitle: string
  surveyStatus: 'draft' | 'published'
  sections: Section[]
  selectedSectionId: string | null
  selectedQuestionId: string | null
  surveySettings: SurveySettings
  allSectionsCollapsed: boolean
  addSection: () => string
  addSectionAt: (index: number) => string
  deleteSection: (id: string) => void
  updateSection: (id: string, data: Partial<Section>) => void
  addQuestion: (sectionId: string, type: string) => void
  addQuestionAt: (sectionId: string, type: string, index: number) => void
  updateQuestion: (id: string, data: Partial<Question>) => void
  deleteQuestion: (id: string) => void
  moveQuestion: (sourceSectionId: string, destSectionId: string, fromIndex: number, toIndex: number) => void
  reorderSections: (fromIndex: number, toIndex: number) => void
  selectSection: (id: string | null) => void
  selectQuestion: (id: string | null) => void
  updateSurveyTitle: (title: string) => void
  updateSurveySettings: (data: Partial<SurveySettings>) => void
  updateSurveyStatus: (status: 'draft' | 'published') => void
  toggleAllSections: (collapsed: boolean) => void
}

const createDefaultQuestion = (type: string): Question => {
  const base: Question = {
    id: crypto.randomUUID(),
    type,
    label: `Untitled ${type} question`,
    required: false,
  }

  if (type === 'divider') {
    return { ...base, label: 'Divider', required: false }
  }

  if (['dropdown', 'radio', 'checkbox'].includes(type)) {
    return { ...base, options: ['Option 1', 'Option 2'] }
  }

  if (type === 'text') {
    return { ...base, placeholder: 'Type your answer' }
  }

  if (type === 'number') {
    return { ...base, validation: { min: 0, max: 100 } }
  }

  if (type === 'matrix') {
    return {
      ...base,
      matrix: {
        rows: ['Row 1', 'Row 2'],
        columns: ['Column 1', 'Column 2'],
        inputType: 'radio',
      },
      validation: { min: 1, max: 5 },
    }
  }

  return base
}

export const useSurveyBuilderStore = create<SurveyBuilderState>()(
  persist(
    (set) => ({
      surveyTitle: 'Untitled Survey',
      surveyStatus: 'draft',
      sections: [
        {
          id: crypto.randomUUID(),
          title: 'Respondent Details',
          description: 'Basic participant information.',
          questions: [],
        },
      ],
      selectedSectionId: null,
      selectedQuestionId: null,
      surveySettings: {
        collectRespondentName: true,
        allowAnonymous: false,
        enableGpsCapture: true,
        requireAllQuestions: false,
        expirationDate: '',
        autoSave: true,
      },
      allSectionsCollapsed: false,
      addSection: () => {
        const newId = crypto.randomUUID()
        set((state) => ({
          sections: [
            ...state.sections,
            {
              id: newId,
              title: `Section ${state.sections.length + 1}`,
              description: '',
              questions: [],
            },
          ],
          selectedSectionId: newId,
        }))
        return newId
      },
      addSectionAt: (index) => {
        const newId = crypto.randomUUID()
        set((state) => {
          const updated = [...state.sections]
          updated.splice(index, 0, {
            id: newId,
            title: `Section ${state.sections.length + 1}`,
            description: '',
            questions: [],
          })
          return { sections: updated, selectedSectionId: newId }
        })
        return newId
      },
      deleteSection: (id) =>
        set((state) => ({
          sections: state.sections.filter((section) => section.id !== id),
          selectedSectionId: state.selectedSectionId === id ? null : state.selectedSectionId,
        })),
      updateSection: (id, data) =>
        set((state) => ({
          sections: state.sections.map((section) =>
            section.id === id ? { ...section, ...data } : section
          ),
        })),
      addQuestion: (sectionId, type) =>
        set((state) => {
          const question = createDefaultQuestion(type)
          return {
            sections: state.sections.map((section) =>
              section.id === sectionId
                ? { ...section, questions: [...section.questions, question] }
                : section
            ),
            selectedQuestionId: question.id,
            selectedSectionId: sectionId,
          }
        }),
      addQuestionAt: (sectionId, type, index) =>
        set((state) => {
          const question = createDefaultQuestion(type)
          return {
            sections: state.sections.map((section) =>
              section.id === sectionId
                ? {
                    ...section,
                    questions: [
                      ...section.questions.slice(0, index),
                      question,
                      ...section.questions.slice(index),
                    ],
                  }
                : section
            ),
            selectedQuestionId: question.id,
            selectedSectionId: sectionId,
          }
        }),
      updateQuestion: (id, data) =>
        set((state) => ({
          sections: state.sections.map((section) => ({
            ...section,
            questions: section.questions.map((q) => (q.id === id ? { ...q, ...data } : q)),
          })),
        })),
      deleteQuestion: (id) =>
        set((state) => ({
          sections: state.sections.map((section) => ({
            ...section,
            questions: section.questions.filter((q) => q.id !== id),
          })),
          selectedQuestionId: state.selectedQuestionId === id ? null : state.selectedQuestionId,
        })),
      moveQuestion: (sourceSectionId, destSectionId, fromIndex, toIndex) =>
        set((state) => {
          const sourceSection = state.sections.find((section) => section.id === sourceSectionId)
          const destSection = state.sections.find((section) => section.id === destSectionId)
          if (!sourceSection || !destSection) return state

          const movedQuestion = sourceSection.questions[fromIndex]
          if (!movedQuestion) return state

          const updatedSections = state.sections.map((section) => {
            if (section.id === sourceSectionId) {
              const updatedQuestions = [...section.questions]
              updatedQuestions.splice(fromIndex, 1)
              return { ...section, questions: updatedQuestions }
            }
            if (section.id === destSectionId) {
              const updatedQuestions = [...section.questions]
              updatedQuestions.splice(toIndex, 0, movedQuestion)
              return { ...section, questions: updatedQuestions }
            }
            return section
          })

          return { sections: updatedSections, selectedQuestionId: movedQuestion.id }
        }),
      reorderSections: (fromIndex, toIndex) =>
        set((state) => {
          const updated = [...state.sections]
          const [moved] = updated.splice(fromIndex, 1)
          updated.splice(toIndex, 0, moved)
          return { sections: updated }
        }),
      selectSection: (id) => set(() => ({ selectedSectionId: id, selectedQuestionId: null })),
      selectQuestion: (id) => set(() => ({ selectedQuestionId: id })),
      updateSurveyTitle: (title) => set(() => ({ surveyTitle: title })),
      updateSurveySettings: (data) =>
        set((state) => ({ surveySettings: { ...state.surveySettings, ...data } })),
      updateSurveyStatus: (status) => set(() => ({ surveyStatus: status })),
      toggleAllSections: (collapsed) => set(() => ({ allSectionsCollapsed: collapsed })),
    }),
    {
      name: 'kemri-survey-builder-draft',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        surveyTitle: state.surveyTitle,
        surveyStatus: state.surveyStatus,
        sections: state.sections,
        selectedSectionId: state.selectedSectionId,
        selectedQuestionId: state.selectedQuestionId,
        surveySettings: state.surveySettings,
        allSectionsCollapsed: state.allSectionsCollapsed,
      }),
    }
  )
)
