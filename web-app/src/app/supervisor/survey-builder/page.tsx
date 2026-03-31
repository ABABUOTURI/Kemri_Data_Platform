'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { RefreshCcw, Plus } from 'lucide-react'
import { SupervisorSidebar } from '@/components/supervisor/SupervisorSidebar'
import { SupervisorTopbar } from '@/components/supervisor/SupervisorTopbar'
import { SurveyTable, type SurveyRecord, type SurveyStatus } from '@/components/survey-builder/SurveyTable'
import { CreateSurveyModal, type CreateSurveyPayload } from '@/components/survey-builder/CreateSurveyModal'
import { QuestionBuilder, type SurveyQuestion } from '@/components/survey-builder/QuestionBuilder'
import { SurveyPreviewModal } from '@/components/survey-builder/SurveyPreviewModal'
import { Button } from '@/components/ui/button'
import { emitAlert } from '@/lib/alerts'

const supervisorDepartment = 'Influenza'

const initialSurveys: SurveyRecord[] = [
  {
    id: 1,
    title: 'Epidemiology Baseline Survey',
    department: supervisorDepartment,
    status: 'draft',
    questionsCount: 3,
    createdDate: '2026-03-18',
    version_number: 1,
    is_active: true,
    responses: 120,
  },
  {
    id: 2,
    title: 'Outbreak Response Survey',
    department: supervisorDepartment,
    status: 'published',
    questionsCount: 5,
    createdDate: '2026-03-16',
    version_number: 2,
    is_active: true,
    responses: 220,
  },
  {
    id: 3,
    title: 'Rapid Assessment Survey',
    department: supervisorDepartment,
    status: 'draft',
    questionsCount: 4,
    createdDate: '2026-03-15',
    version_number: 1,
    is_active: true,
    responses: 40,
  },
  {
    id: 4,
    title: 'Community Awareness Survey',
    department: supervisorDepartment,
    status: 'published',
    questionsCount: 6,
    createdDate: '2026-03-14',
    version_number: 1,
    is_active: true,
    responses: 190,
  },
  {
    id: 5,
    title: 'Health Facility Audit',
    department: supervisorDepartment,
    status: 'archived',
    questionsCount: 8,
    createdDate: '2026-03-10',
    version_number: 3,
    is_active: false,
    responses: 320,
  },
  {
    id: 6,
    title: 'Outreach Feedback Survey',
    department: supervisorDepartment,
    status: 'draft',
    questionsCount: 5,
    createdDate: '2026-03-09',
    version_number: 1,
    is_active: true,
    responses: 15,
  },
  {
    id: 7,
    title: 'Maternal Health Check',
    department: supervisorDepartment,
    status: 'published',
    questionsCount: 7,
    createdDate: '2026-03-07',
    version_number: 2,
    is_active: true,
    responses: 210,
  },
  {
    id: 8,
    title: 'Household Sanitation Survey',
    department: supervisorDepartment,
    status: 'draft',
    questionsCount: 9,
    createdDate: '2026-03-05',
    version_number: 1,
    is_active: true,
    responses: 25,
  },
  {
    id: 9,
    title: 'Nutrition Follow-up Survey',
    department: supervisorDepartment,
    status: 'published',
    questionsCount: 4,
    createdDate: '2026-03-03',
    version_number: 1,
    is_active: true,
    responses: 160,
  },
  {
    id: 10,
    title: 'Community Risk Mapping',
    department: supervisorDepartment,
    status: 'archived',
    questionsCount: 6,
    createdDate: '2026-03-01',
    version_number: 2,
    is_active: false,
    responses: 95,
  },
]

const initialQuestions: Record<number, SurveyQuestion[]> = {
  1: [
    {
      id: 101,
      question: 'What is your age?',
      type: 'number',
      required: true,
      options: [],
      validation: { required: true },
    },
  ],
  2: [
    {
      id: 201,
      question: 'Have you experienced symptoms in the past 14 days?',
      type: 'radio',
      required: true,
      options: ['Yes', 'No'],
      validation: { required: true },
    },
  ],
}

export default function SupervisorSurveyBuilderPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [surveys, setSurveys] = useState<SurveyRecord[]>(initialSurveys)
  const [questions, setQuestions] = useState<Record<number, SurveyQuestion[]>>(initialQuestions)
  const [selectedSurvey, setSelectedSurvey] = useState<SurveyRecord | null>(null)
  const [previewSurvey, setPreviewSurvey] = useState<SurveyRecord | null>(null)
  const [editOpen, setEditOpen] = useState(false)
  const [builderOpen, setBuilderOpen] = useState(false)
  const [filterStatus, setFilterStatus] = useState<'all' | SurveyStatus>('all')
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'responses'>('newest')
  const [autoSaveMessage, setAutoSaveMessage] = useState('')
  const [page, setPage] = useState(1)
  const router = useRouter()
  const pageSize = 10

  useEffect(() => {
    if (!builderOpen) return
    const timer = setInterval(() => {
      setAutoSaveMessage('Draft auto-saved.')
      setTimeout(() => setAutoSaveMessage(''), 1500)
    }, 4000)
    return () => clearInterval(timer)
  }, [builderOpen])

  const filteredSurveys = useMemo(() => {
    let data = surveys
    if (filterStatus !== 'all') {
      data = data.filter((survey) => survey.status === filterStatus)
    }
    if (sortBy === 'responses') {
      data = [...data].sort((a, b) => b.responses - a.responses)
    }
    if (sortBy === 'newest') {
      data = [...data].sort((a, b) => b.createdDate.localeCompare(a.createdDate))
    }
    if (sortBy === 'oldest') {
      data = [...data].sort((a, b) => a.createdDate.localeCompare(b.createdDate))
    }
    return data
  }, [surveys, filterStatus, sortBy])

  const total = filteredSurveys.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const visibleSurveys = filteredSurveys.slice((page - 1) * pageSize, page * pageSize)

  const handleEditSurvey = (payload: CreateSurveyPayload) => {
    if (!selectedSurvey) return
    setSurveys((prev) =>
      prev.map((survey) =>
        survey.id === selectedSurvey.id
          ? {
              ...survey,
              title: payload.title,
              status: payload.status,
              createdDate: payload.startDate,
              version_number: survey.version_number + 1,
              is_active: true,
            }
          : survey
      )
    )
    setEditOpen(false)
    emitAlert({
      type: 'success',
      variant: 'expanded',
      title: 'Survey updated',
      message: `${payload.title} has been updated.`,
    })
  }

  const handleSaveQuestions = (updated: SurveyQuestion[]) => {
    if (!selectedSurvey) return
    setQuestions((prev) => ({ ...prev, [selectedSurvey.id]: updated }))
    setSurveys((prev) =>
      prev.map((survey) =>
        survey.id === selectedSurvey.id ? { ...survey, questionsCount: updated.length } : survey
      )
    )
    setBuilderOpen(false)
    emitAlert({
      type: 'success',
      title: 'Questions saved',
      message: `Updated ${updated.length} questions.`,
    })
  }

  const handleDeleteSurvey = (survey: SurveyRecord) => {
    if (!window.confirm('Are you sure you want to delete this survey?')) return
    setSurveys((prev) => prev.filter((item) => item.id !== survey.id))
    emitAlert({
      type: 'warning',
      title: 'Survey deleted',
      message: `${survey.title} was removed.`,
    })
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
          department={supervisorDepartment}
          notifications={1}
          notificationsList={[{ title: 'Survey drafts auto-saved.', time: 'Just now' }]}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Survey Builder
              </h1>
              <p className="text-sm text-slate-500">
                Create, design, and manage dynamic surveys for field data collection.
              </p>
            </div>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300"
              aria-label="Refresh survey data"
              onClick={() => window.location.reload()}
            >
              <RefreshCcw className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                className="gap-2"
                onClick={() => router.push('/supervisor/surveys/create')}
              >
                <Plus className="h-4 w-4" />
                Create Survey
              </Button>
            </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
                  value={filterStatus}
                  onChange={(event) => {
                    setFilterStatus(event.target.value as SurveyStatus | 'all')
                    setPage(1)
                  }}
                >
                  <option value="all">All</option>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
                <select
                  className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
                  value={sortBy}
                  onChange={(event) => {
                    setSortBy(event.target.value as typeof sortBy)
                    setPage(1)
                  }}
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="responses">Most Responses</option>
                </select>
              </div>
            </div>

            {autoSaveMessage && (
              <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                {autoSaveMessage}
              </div>
            )}

            <SurveyTable
              data={visibleSurveys}
              page={page}
              pageSize={pageSize}
              total={total}
              onEdit={(survey) => {
                setSelectedSurvey(survey)
                setEditOpen(true)
              }}
              onAddQuestions={(survey) => {
                setSelectedSurvey(survey)
                setBuilderOpen(true)
              }}
              onDelete={handleDeleteSurvey}
              onPreview={(survey) => setPreviewSurvey(survey)}
              onTogglePublish={(survey) => {
                setSurveys((prev) =>
                  prev.map((item) =>
                    item.id === survey.id
                      ? {
                          ...item,
                          status: item.status === 'published' ? 'draft' : 'published',
                        }
                      : item
                  )
                )
                emitAlert({
                  type: survey.status === 'published' ? 'warning' : 'success',
                  title:
                    survey.status === 'published' ? 'Survey unpublished' : 'Survey published',
                  message: `${survey.title} is now ${
                    survey.status === 'published' ? 'a draft' : 'published'
                  }.`,
                })
              }}
              onPrevPage={() => setPage((prev) => Math.max(1, prev - 1))}
              onNextPage={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            />
          </div>
        </div>
      </div>

      <CreateSurveyModal
        open={editOpen}
        department={supervisorDepartment}
        mode="edit"
        initialValues={
          selectedSurvey
            ? {
                title: selectedSurvey.title,
                description: '',
                department: selectedSurvey.department,
                startDate: selectedSurvey.createdDate,
                endDate: '',
                status: selectedSurvey.status,
              }
            : undefined
        }
        onClose={() => setEditOpen(false)}
        onSubmit={handleEditSurvey}
      />
      <QuestionBuilder
        open={builderOpen}
        onClose={() => setBuilderOpen(false)}
        questions={selectedSurvey ? questions[selectedSurvey.id] ?? [] : []}
        onSave={handleSaveQuestions}
      />
      <SurveyPreviewModal
        open={Boolean(previewSurvey)}
        onClose={() => setPreviewSurvey(null)}
        survey={
          previewSurvey
            ? {
                title: previewSurvey.title,
                supervisor: 'John Doe',
                department: previewSurvey.department,
                questions: (questions[previewSurvey.id] ?? []).map((question) => ({
                  id: question.id,
                  label: question.question,
                })),
              }
            : null
        }
      />
    </div>
  )
}
