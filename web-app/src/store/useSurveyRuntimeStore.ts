'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

type Responses = Record<string, any>

type SurveyRuntimeState = {
  currentSectionIndex: number
  responses: Responses
  errors: Record<string, string>
  setAnswer: (questionId: string, value: any) => void
  nextSection: () => void
  prevSection: () => void
  setErrors: (errors: Record<string, string>) => void
  submitSurvey: (surveyId: string) => void
  reset: () => void
}

export const useSurveyRuntimeStore = create<SurveyRuntimeState>()(
  persist(
    (set, get) => ({
      currentSectionIndex: 0,
      responses: {},
      errors: {},
      setAnswer: (questionId, value) =>
        set((state) => ({
          responses: { ...state.responses, [questionId]: value },
        })),
      nextSection: () =>
        set((state) => ({
          currentSectionIndex: state.currentSectionIndex + 1,
        })),
      prevSection: () =>
        set((state) => ({
          currentSectionIndex: Math.max(0, state.currentSectionIndex - 1),
        })),
      setErrors: (errors) => set(() => ({ errors })),
      submitSurvey: (surveyId) => {
        const payload = {
          surveyId,
          responses: get().responses,
          submittedAt: new Date().toISOString(),
        }
        // eslint-disable-next-line no-console
        console.log(JSON.stringify(payload, null, 2))
      },
      reset: () => set(() => ({ currentSectionIndex: 0, responses: {}, errors: {} })),
    }),
    {
      name: 'kemri-survey-runtime',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentSectionIndex: state.currentSectionIndex,
        responses: state.responses,
      }),
    }
  )
)
