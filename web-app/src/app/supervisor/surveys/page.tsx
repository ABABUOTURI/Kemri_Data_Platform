'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { SupervisorSidebar } from '@/components/supervisor/SupervisorSidebar'
import { SupervisorTopbar } from '@/components/supervisor/SupervisorTopbar'
import { SurveyStatsCards } from '@/components/surveys/SurveyStatsCards'
import { SurveyFilters } from '@/components/surveys/SurveyFilters'
import { SurveyTable } from '@/components/surveys/SurveyTable'
import { SurveyPreviewModal, type SurveyRecord } from '@/components/surveys/SurveyPreviewModal'
import { Button } from '@/components/ui/button'

const surveys: SurveyRecord[] = [
  {
    id: 1,
    title: 'Influenza Sentinel Survey',
    department: 'Influenza',
    supervisor: 'John Doe',
    status: 'In Progress',
    questions: [
      'Have you had flu-like symptoms recently?',
      'Did you receive a flu vaccination this season?',
      'Were there any household illnesses in the past 14 days?',
    ],
  },
  {
    id: 2,
    title: 'Influenza Vaccination Audit',
    department: 'Influenza',
    supervisor: 'John Doe',
    status: 'Pending',
    questions: [
      'How many vaccines were administered today?',
      'Were there any cold chain issues?',
      'Any adverse events reported?',
    ],
  },
  {
    id: 3,
    title: 'Respiratory Symptoms Survey',
    department: 'Influenza',
    supervisor: 'John Doe',
    status: 'Completed',
    questions: [
      'Are you currently experiencing a cough?',
      'Have you had a fever in the last 7 days?',
      'Did you seek medical attention?',
    ],
  },
  {
    id: 4,
    title: 'Seasonal Flu Follow-up',
    department: 'Influenza',
    supervisor: 'John Doe',
    status: 'In Progress',
    questions: [
      'Have symptoms improved since last visit?',
      'Did you complete the prescribed medication?',
      'Any new household cases?',
    ],
  },
  {
    id: 5,
    title: 'Influenza Case Investigation',
    department: 'Influenza',
    supervisor: 'John Doe',
    status: 'Pending',
    questions: [
      'Was the case confirmed by lab?',
      'Did the patient isolate?',
      'Were close contacts screened?',
    ],
  },
  {
    id: 6,
    title: 'Influenza Community Survey',
    department: 'Influenza',
    supervisor: 'John Doe',
    status: 'Completed',
    questions: [
      'Have you been vaccinated this season?',
      'Do you know where to get tested?',
      'Would you attend a community outreach again?',
    ],
  },
  {
    id: 7,
    title: 'Influenza Exposure Screening',
    department: 'Influenza',
    supervisor: 'John Doe',
    status: 'Cancelled',
    questions: [
      'Were household contacts symptomatic?',
      'Any travel history in past 14 days?',
      'Follow-up scheduled?',
    ],
  },
  {
    id: 8,
    title: 'Influenza Facility Audit',
    department: 'Influenza',
    supervisor: 'John Doe',
    status: 'Pending',
    questions: [
      'Were isolation rooms available?',
      'Were PPE supplies sufficient?',
      'Any staffing challenges today?',
    ],
  },
  {
    id: 9,
    title: 'Influenza Risk Mapping',
    department: 'Influenza',
    supervisor: 'John Doe',
    status: 'In Progress',
    questions: [
      'Are high-risk zones identified?',
      'Any community events reported?',
      'Are health alerts needed?',
    ],
  },
  {
    id: 10,
    title: 'Influenza Follow-up Visit',
    department: 'Influenza',
    supervisor: 'John Doe',
    status: 'Completed',
    questions: [
      'Did the patient recover fully?',
      'Any persistent symptoms?',
      'Any additional follow-up needed?',
    ],
  },
]

const departments = ['All Departments', 'Influenza']

export default function SupervisorSurveysPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments')
  const [previewSurvey, setPreviewSurvey] = useState<SurveyRecord | null>(null)
  const [page, setPage] = useState(1)
  const router = useRouter()
  const pageSize = 10

  const stats = useMemo(() => {
    const pendingSurveys = surveys.filter((survey) => survey.status === 'Pending').length
    const completedSurveys = surveys.filter((survey) => survey.status === 'Completed').length
    const cancelledSurveys = surveys.filter((survey) => survey.status === 'Cancelled').length
    return {
      totalSurveys: surveys.length,
      pendingSurveys,
      completedSurveys,
      cancelledSurveys,
      totalResponses: surveys.length * 38,
    }
  }, [])

  const departmentSurveys = useMemo(() => {
    if (selectedDepartment === 'All Departments') return surveys
    return surveys.filter((survey) => survey.department === selectedDepartment)
  }, [selectedDepartment])

  const analytics = useMemo(() => {
    const totalResponses = departmentSurveys.length * 38
    const completedResponses =
      departmentSurveys.filter((survey) => survey.status === 'Completed').length * 38
    const pendingResponses = totalResponses - completedResponses
    const completionRate =
      totalResponses === 0 ? 0 : Math.round((completedResponses / totalResponses) * 100)
    return { completionRate, totalResponses, completedResponses, pendingResponses }
  }, [departmentSurveys])

  const total = departmentSurveys.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const visibleSurveys = departmentSurveys.slice((page - 1) * pageSize, page * pageSize)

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
          department="Influenza"
          notifications={2}
          notificationsList={[
            { title: 'Survey assignments updated.', time: '20 mins ago' },
            { title: 'New draft survey saved.', time: 'Yesterday' },
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Surveys Overview
              </h1>
              <p className="text-sm text-slate-500">
                Track survey activity, completion status, and assignment readiness.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                onClick={() => router.push('/supervisor/surveys/assignments')}
              >
                Manage Assignments
              </Button>
              <Button onClick={() => router.push('/supervisor/surveys/create')}>
                Create Survey
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <SurveyStatsCards {...stats} />

            <SurveyFilters
              department={selectedDepartment}
              departments={departments}
              onDepartmentChange={(department) => {
                setSelectedDepartment(department)
                setPage(1)
              }}
              analytics={analytics}
            />

            <SurveyTable
              data={visibleSurveys}
              page={page}
              pageSize={pageSize}
              total={total}
              onPrevPage={() => setPage((prev) => Math.max(1, prev - 1))}
              onNextPage={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              onPreview={(survey) => setPreviewSurvey(survey)}
              showDepartment={false}
            />
          </div>
        </div>
      </div>

      <SurveyPreviewModal
        open={Boolean(previewSurvey)}
        onClose={() => setPreviewSurvey(null)}
        survey={previewSurvey}
      />
    </div>
  )
}
