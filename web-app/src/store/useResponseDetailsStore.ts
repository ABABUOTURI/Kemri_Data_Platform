'use client'

import { create } from 'zustand'

export type ResponseDetails = {
  id: string
  surveyId: string
  surveyName: string
  fieldStaffName: string
  department: string
  submittedAt: string
  status: 'pending' | 'approved' | 'rejected'
  responses: Record<string, any>
  gps?: {
    lat: number
    lng: number
  }
  review?: {
    reviewedBy: string
    reviewedAt: string
    comment?: string
  }
}

export type SurveySchema = {
  sections: {
    id: string
    title: string
    description?: string
    questions: {
      id: string
      label: string
      type: string
    }[]
  }[]
}

type ResponseDetailsState = {
  response: ResponseDetails | null
  surveySchema: SurveySchema | null
  loading: boolean
  fetchResponse: (id: string) => void
  updateStatus: (status: ResponseDetails['status'], comment?: string) => void
  subscribeToUpdates: (id: string, onUpdate: () => void) => () => void
}

const mockSchema: SurveySchema = {
  sections: [
    {
      id: 'section-1',
      title: 'Respondent Details',
      description: 'Basic participant information.',
      questions: [
        { id: 'q1', label: 'Full Name', type: 'text' },
        { id: 'q2', label: 'Age', type: 'number' },
        { id: 'q3', label: 'Symptoms experienced', type: 'checkbox' },
      ],
    },
    {
      id: 'section-2',
      title: 'Exposure & Evidence',
      description: 'Supporting data and attachments.',
      questions: [
        { id: 'q4', label: 'Household photo', type: 'image' },
        { id: 'q5', label: 'Audio note', type: 'audio' },
        { id: 'q6', label: 'Survey rating', type: 'rating' },
        { id: 'q7', label: 'Visit date', type: 'date' },
      ],
    },
  ],
}

const mockResponses: ResponseDetails[] = [
  {
    id: 'response-1',
    surveyId: 'survey-1',
    surveyName: 'Influenza Sentinel',
    fieldStaffName: 'John Mwangi',
    department: 'Influenza',
    submittedAt: '2026-03-21 09:12',
    status: 'pending',
    responses: {
      q1: 'Lucy Akinyi',
      q2: 34,
      q3: ['Fever', 'Headache'],
      q4: '/kemri-logo.webp',
      q5: '',
      q6: 4,
      q7: '2026-03-20',
    },
    gps: { lat: -1.2921, lng: 36.8219 },
  },
]

export const useResponseDetailsStore = create<ResponseDetailsState>((set) => ({
  response: null,
  surveySchema: null,
  loading: false,
  fetchResponse: (id) => {
    set({ loading: true })
    setTimeout(() => {
      const response = mockResponses.find((item) => item.id === id) ?? mockResponses[0]
      set({ response, surveySchema: mockSchema, loading: false })
    }, 700)
  },
  updateStatus: (status, comment) =>
    set((state) => {
      if (!state.response) return state
      const updated: ResponseDetails = {
        ...state.response,
        status,
        review: {
          reviewedBy: 'Supervisor John Doe',
          reviewedAt: new Date().toISOString(),
          comment,
        },
      }
      return { response: updated }
    }),
  subscribeToUpdates: (_id, onUpdate) => {
    const timer = setInterval(() => {
      onUpdate()
    }, 15000)
    return () => clearInterval(timer)
  },
}))
