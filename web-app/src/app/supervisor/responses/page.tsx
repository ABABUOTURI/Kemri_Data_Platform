'use client'

import { useEffect, useMemo, useState } from 'react'
import { RefreshCcw } from 'lucide-react'
import { SupervisorSidebar } from '@/components/supervisor/SupervisorSidebar'
import { SupervisorTopbar } from '@/components/supervisor/SupervisorTopbar'
import {
  ResponseTable,
  type ResponseRecord,
} from '@/components/responses/ResponseTable'
import { ResponseDetailsModal } from '@/components/responses/ResponseDetailsModal'

const mockResponses: ResponseRecord[] = [
  {
    id: 'r1',
    surveyName: 'Influenza Sentinel',
    fieldStaffName: 'John Mwangi',
    department: 'Influenza',
    submittedAt: '2026-03-20 09:12',
    status: 'completed',
  },
  {
    id: 'r2',
    surveyName: 'Influenza Vaccination Audit',
    fieldStaffName: 'Aisha Njeri',
    department: 'Influenza',
    submittedAt: '2026-03-20 10:01',
    status: 'pending',
  },
  {
    id: 'r3',
    surveyName: 'Influenza Sentinel Survey',
    fieldStaffName: 'Grace Wambui',
    department: 'Influenza',
    submittedAt: '2026-03-20 08:45',
    status: 'draft',
  },
  {
    id: 'r4',
    surveyName: 'Respiratory Symptoms Survey',
    fieldStaffName: 'Peter Otieno',
    department: 'Influenza',
    submittedAt: '2026-03-19 16:32',
    status: 'completed',
  },
  {
    id: 'r5',
    surveyName: 'Seasonal Flu Follow-up',
    fieldStaffName: 'John Mwangi',
    department: 'Influenza',
    submittedAt: '2026-03-20 12:05',
    status: 'pending',
  },
  {
    id: 'r6',
    surveyName: 'Influenza Case Investigation',
    fieldStaffName: 'Aisha Njeri',
    department: 'Influenza',
    submittedAt: '2026-03-19 14:22',
    status: 'completed',
  },
  {
    id: 'r7',
    surveyName: 'Influenza Sentinel',
    fieldStaffName: 'Peter Otieno',
    department: 'Influenza',
    submittedAt: '2026-03-18 11:40',
    status: 'draft',
  },
  {
    id: 'r8',
    surveyName: 'Influenza Vaccination Audit',
    fieldStaffName: 'Grace Wambui',
    department: 'Influenza',
    submittedAt: '2026-03-17 09:15',
    status: 'completed',
  },
  {
    id: 'r9',
    surveyName: 'Respiratory Symptoms Survey',
    fieldStaffName: 'John Mwangi',
    department: 'Influenza',
    submittedAt: '2026-03-16 17:55',
    status: 'pending',
  },
  {
    id: 'r10',
    surveyName: 'Seasonal Flu Follow-up',
    fieldStaffName: 'Aisha Njeri',
    department: 'Influenza',
    submittedAt: '2026-03-15 13:10',
    status: 'draft',
  },
]

export default function SupervisorResponsesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [responses, setResponses] = useState<ResponseRecord[]>(mockResponses)
  const [selectedResponse, setSelectedResponse] = useState<ResponseRecord | null>(null)
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const pageSize = 10

  const [filterSurvey, setFilterSurvey] = useState('All Surveys')
  const [filterStaff, setFilterStaff] = useState('All Staff')
  const [filterStatus, setFilterStatus] = useState<'all' | ResponseRecord['status']>('all')
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest')

  const currentUserDepartment = useMemo(() => {
    if (typeof window === 'undefined') return ''
    const fromWindow = (window as any)?.currentUser?.department as string | undefined
    const fromStorage = localStorage.getItem('kemri-current-department') ?? undefined
    return fromWindow || fromStorage || 'Influenza'
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setResponses((prev) => [...prev])
    }, 12000)
    return () => clearInterval(interval)
  }, [])

  const departmentResponses = useMemo(() => {
    return responses.filter((response) => response.department === currentUserDepartment)
  }, [responses, currentUserDepartment])

  const filteredResponses = useMemo(() => {
    let data = departmentResponses
    if (filterSurvey !== 'All Surveys') {
      data = data.filter((response) => response.surveyName === filterSurvey)
    }
    if (filterStaff !== 'All Staff') {
      data = data.filter((response) => response.fieldStaffName === filterStaff)
    }
    if (filterStatus !== 'all') {
      data = data.filter((response) => response.status === filterStatus)
    }
    data = [...data].sort((a, b) => {
      const aDate = new Date(a.submittedAt).getTime()
      const bDate = new Date(b.submittedAt).getTime()
      return sortOrder === 'newest' ? bDate - aDate : aDate - bDate
    })
    return data
  }, [departmentResponses, filterSurvey, filterStaff, filterStatus, sortOrder])

  const total = filteredResponses.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const visibleResponses = filteredResponses.slice((page - 1) * pageSize, page * pageSize)

  const surveys = useMemo(() => {
    return ['All Surveys', ...new Set(departmentResponses.map((item) => item.surveyName))]
  }, [departmentResponses])

  const staff = useMemo(() => {
    return ['All Staff', ...new Set(departmentResponses.map((item) => item.fieldStaffName))]
  }, [departmentResponses])

  const handleRefresh = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 900)
  }

  const handleDelete = (response: ResponseRecord) => {
    if (!window.confirm('Delete this response?')) return
    setResponses((prev) => prev.filter((item) => item.id !== response.id))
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
          department={currentUserDepartment || 'Department'}
          notifications={1}
          notificationsList={[{ title: 'New response received.', time: 'Just now' }]}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <div className="flex-1 overflow-y-auto px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">Response Monitoring</h1>
              <p className="text-sm text-slate-500">
                View and track incoming survey responses from your department
              </p>
            </div>
            <button
              type="button"
              onClick={handleRefresh}
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-primary/40 hover:bg-primary/10"
              aria-label="Refresh"
            >
              <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>

          <div className="mb-6 flex flex-wrap items-center gap-2">
            <select
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
              value={filterSurvey}
              onChange={(event) => {
                setFilterSurvey(event.target.value)
                setPage(1)
              }}
            >
              {surveys.map((survey) => (
                <option key={survey}>{survey}</option>
              ))}
            </select>
            <select
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
              value={filterStaff}
              onChange={(event) => {
                setFilterStaff(event.target.value)
                setPage(1)
              }}
            >
              {staff.map((member) => (
                <option key={member}>{member}</option>
              ))}
            </select>
            <select
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
              value={filterStatus}
              onChange={(event) => {
                setFilterStatus(event.target.value as ResponseRecord['status'] | 'all')
                setPage(1)
              }}
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="draft">Draft</option>
            </select>
            <select
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
              value={sortOrder}
              onChange={(event) => {
                setSortOrder(event.target.value as typeof sortOrder)
                setPage(1)
              }}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>

          {loading && (
            <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500">
              Loading responses...
            </div>
          )}

          <ResponseTable
            data={visibleResponses}
            page={page}
            pageSize={pageSize}
            total={total}
            onView={(record) => setSelectedResponse(record)}
            onDelete={handleDelete}
            onPrevPage={() => setPage((prev) => Math.max(1, prev - 1))}
            onNextPage={() => setPage((prev) => Math.min(totalPages, prev + 1))}
          />
        </div>
      </div>

      <ResponseDetailsModal
        open={Boolean(selectedResponse)}
        onClose={() => setSelectedResponse(null)}
        response={selectedResponse}
      />
    </div>
  )
}
