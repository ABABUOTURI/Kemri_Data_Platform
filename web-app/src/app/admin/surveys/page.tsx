'use client'

import { useMemo, useState } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Topbar } from '@/components/dashboard/Topbar'
import { SurveyStatsCards } from '@/components/surveys/SurveyStatsCards'
import { SurveyFilters } from '@/components/surveys/SurveyFilters'
import { SurveyTable } from '@/components/surveys/SurveyTable'
import { SurveyPreviewModal, type SurveyRecord } from '@/components/surveys/SurveyPreviewModal'

const surveys: SurveyRecord[] = [
  {
    id: 1,
    title: 'Influenza Baseline Survey',
    department: 'Influenza',
    supervisor: 'Grace Wanjiku',
    status: 'Completed',
    questions: [
      'What is your age?',
      'What is your gender?',
      'What county do you live in?',
      'Have you experienced symptoms in the past 14 days?',
    ],
  },
  {
    id: 2,
    title: 'Malaria Field Check',
    department: 'Malaria',
    supervisor: 'Peter Mwangi',
    status: 'In Progress',
    questions: [
      'Did you sleep under a treated net last night?',
      'Have you traveled recently?',
      'Do you have fever symptoms?',
    ],
  },
  {
    id: 3,
    title: 'TB Contact Tracing',
    department: 'TB',
    supervisor: 'Angela Otieno',
    status: 'Pending',
    questions: [
      'Have you been exposed to TB patients?',
      'Do you have a persistent cough?',
      'Have you taken TB tests before?',
    ],
  },
  {
    id: 4,
    title: 'HIV Clinic Follow-up',
    department: 'HIV',
    supervisor: 'Diana Atieno',
    status: 'Completed',
    questions: [
      'When was your last visit?',
      'Are you on ARV treatment?',
      'Do you need additional support?',
    ],
  },
  {
    id: 5,
    title: 'Influenza Post-campaign',
    department: 'Influenza',
    supervisor: 'Grace Wanjiku',
    status: 'In Progress',
    questions: [
      'Did you attend the campaign?',
      'Were materials provided?',
      'Would you recommend the program?',
    ],
  },
  {
    id: 6,
    title: 'HIV Outreach Survey',
    department: 'HIV',
    supervisor: 'Diana Atieno',
    status: 'Pending',
    questions: [
      'Have you attended outreach sessions?',
      'Were counseling services offered?',
      'Do you need additional resources?',
    ],
  },
]

const departments = ['All Departments', 'Influenza', 'Malaria', 'HIV', 'TB']

export default function AdminSurveysPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments')
  const [previewSurvey, setPreviewSurvey] = useState<SurveyRecord | null>(null)
  const [page, setPage] = useState(1)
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
      totalResponses: surveys.length * 40,
    }
  }, [])

  const departmentSurveys = useMemo(() => {
    if (selectedDepartment === 'All Departments') return surveys
    return surveys.filter((survey) => survey.department === selectedDepartment)
  }, [selectedDepartment])

  const analytics = useMemo(() => {
    const totalResponses = departmentSurveys.length * 40
    const completedResponses = departmentSurveys.filter((survey) => survey.status === 'Completed').length * 40
    const pendingResponses = totalResponses - completedResponses
    const completionRate = totalResponses === 0 ? 0 : Math.round((completedResponses / totalResponses) * 100)
    return { completionRate, totalResponses, completedResponses, pendingResponses }
  }, [departmentSurveys])

  const total = departmentSurveys.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const visibleSurveys = departmentSurveys.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 bg-slate-900/30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-slate-50">
        <Topbar
          userName="John Doe"
          notifications={2}
          notificationsList={[
            { title: 'Survey completion rate updated.', time: '1 hour ago' },
            { title: 'New department survey created.', time: 'Yesterday' },
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Survey Monitoring
            </h1>
            <p className="text-sm text-slate-500">
              Monitor survey activity, response progress, and completion statistics across departments.
            </p>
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
