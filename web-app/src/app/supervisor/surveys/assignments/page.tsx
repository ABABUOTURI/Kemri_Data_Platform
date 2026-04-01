'use client'

import { useMemo, useState } from 'react'
import { RefreshCcw } from 'lucide-react'
import { SupervisorSidebar } from '@/components/supervisor/SupervisorSidebar'
import { SupervisorTopbar } from '@/components/supervisor/SupervisorTopbar'
import { Button } from '@/components/ui/button'
import {
  AssignmentsTable,
  type Assignment,
} from '@/components/survey-assignments/AssignmentsTable'
import { AssignDepartmentModal } from '@/components/survey-assignments/AssignDepartmentModal'
import { AssignStaffModal } from '@/components/survey-assignments/AssignStaffModal'
import { DeleteAssignmentModal } from '@/components/survey-assignments/DeleteAssignmentModal'
import { emitAlert } from '@/lib/alerts'

const departments = ['Influenza']
const surveys = [
  'Influenza Sentinel',
  'Influenza Vaccination Audit',
  'Respiratory Symptoms Survey',
  'Seasonal Flu Follow-up',
  'Influenza Case Investigation',
]

const staffDirectory: Record<string, { name: string; department: string }> = {
  KEMRI004: { name: 'Grace Wambui', department: 'Influenza' },
  KEMRI005: { name: 'David Ouma', department: 'Influenza' },
  KEMRI006: { name: 'Faith Kiplagat', department: 'Influenza' },
}

const computeStatus = (startDate: string, endDate: string): Assignment['status'] => {
  const now = new Date()
  const start = new Date(startDate)
  const end = new Date(endDate)
  if (now < start) return 'upcoming'
  if (now > end) return 'expired'
  return 'active'
}

export default function SurveyAssignmentsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [filterSurvey, setFilterSurvey] = useState('All Surveys')
  const [sortBy, setSortBy] = useState<'start' | 'end'>('start')
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: 'a1',
      surveyName: 'Influenza Sentinel',
      department: 'Influenza',
      assignedToType: 'department',
      assignedTo: 'Influenza',
      startDate: '2026-03-10',
      endDate: '2026-03-30',
      status: 'active',
    },
    {
      id: 'a2',
      surveyName: 'Influenza Vaccination Audit',
      department: 'Influenza',
      assignedToType: 'staff',
      assignedTo: 'Grace Wambui',
      workId: 'KEMRI004',
      startDate: '2026-03-20',
      endDate: '2026-04-15',
      status: 'upcoming',
    },
    {
      id: 'a3',
      surveyName: 'Respiratory Symptoms Survey',
      department: 'Influenza',
      assignedToType: 'department',
      assignedTo: 'Influenza',
      startDate: '2026-03-05',
      endDate: '2026-03-22',
      status: 'active',
    },
    {
      id: 'a4',
      surveyName: 'Seasonal Flu Follow-up',
      department: 'Influenza',
      assignedToType: 'staff',
      assignedTo: 'Grace Wambui',
      workId: 'KEMRI004',
      startDate: '2026-03-01',
      endDate: '2026-03-18',
      status: 'expired',
    },
    {
      id: 'a5',
      surveyName: 'Influenza Case Investigation',
      department: 'Influenza',
      assignedToType: 'staff',
      assignedTo: 'David Ouma',
      workId: 'KEMRI005',
      startDate: '2026-03-19',
      endDate: '2026-04-02',
      status: 'active',
    },
    {
      id: 'a6',
      surveyName: 'Influenza Sentinel',
      department: 'Influenza',
      assignedToType: 'department',
      assignedTo: 'Influenza',
      startDate: '2026-03-25',
      endDate: '2026-04-20',
      status: 'upcoming',
    },
    {
      id: 'a7',
      surveyName: 'Influenza Vaccination Audit',
      department: 'Influenza',
      assignedToType: 'staff',
      assignedTo: 'Faith Kiplagat',
      workId: 'KEMRI006',
      startDate: '2026-03-12',
      endDate: '2026-03-29',
      status: 'active',
    },
    {
      id: 'a8',
      surveyName: 'Respiratory Symptoms Survey',
      department: 'Influenza',
      assignedToType: 'department',
      assignedTo: 'Influenza',
      startDate: '2026-02-20',
      endDate: '2026-03-05',
      status: 'expired',
    },
    {
      id: 'a9',
      surveyName: 'Seasonal Flu Follow-up',
      department: 'Influenza',
      assignedToType: 'department',
      assignedTo: 'Influenza',
      startDate: '2026-03-10',
      endDate: '2026-03-25',
      status: 'active',
    },
    {
      id: 'a10',
      surveyName: 'Influenza Case Investigation',
      department: 'Influenza',
      assignedToType: 'staff',
      assignedTo: 'Grace Wambui',
      workId: 'KEMRI004',
      startDate: '2026-03-28',
      endDate: '2026-04-10',
      status: 'upcoming',
    },
  ])

  const [departmentModalOpen, setDepartmentModalOpen] = useState(false)
  const [staffModalOpen, setStaffModalOpen] = useState(false)
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Assignment | null>(null)
  const [toast, setToast] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 10

  const filteredAssignments = useMemo(() => {
    const updated = assignments.map((assignment) => ({
      ...assignment,
      status: computeStatus(assignment.startDate, assignment.endDate),
    }))

    const filtered = updated.filter((assignment) => {
      const matchesSurvey = filterSurvey === 'All Surveys' || assignment.surveyName === filterSurvey
      return matchesSurvey
    })

    return filtered.sort((a, b) => {
      const aDate = new Date(sortBy === 'start' ? a.startDate : a.endDate).getTime()
      const bDate = new Date(sortBy === 'start' ? b.startDate : b.endDate).getTime()
      return aDate - bDate
    })
  }, [assignments, filterSurvey, sortBy])

  const total = filteredAssignments.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const visibleAssignments = filteredAssignments.slice((page - 1) * pageSize, page * pageSize)

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 800)
  }

  const handleSaveAssignment = (assignment: Assignment) => {
    setAssignments((prev) => {
      const exists = prev.find((item) => item.id === assignment.id)
      if (exists) {
        return prev.map((item) => (item.id === assignment.id ? assignment : item))
      }

      if (assignment.assignedToType === 'department') {
        const staffMatches = Object.entries(staffDirectory).filter(
          ([, staff]) => staff.department === assignment.department
        )
        const created = staffMatches.map(([workId, staff]) => ({
          ...assignment,
          id: crypto.randomUUID(),
          assignedToType: 'staff' as const,
          assignedTo: staff.name,
          workId,
        }))
        return [...created, ...prev]
      }

      return [assignment, ...prev]
    })
    setToast('Assignment saved successfully.')
    emitAlert({ type: 'success', title: 'Assignment saved', message: 'Survey assignment updated.' })
    setEditingAssignment(null)
    setDepartmentModalOpen(false)
    setStaffModalOpen(false)
    setTimeout(() => setToast(''), 3000)
  }

  const handleDeleteAssignment = (assignment: Assignment) => {
    setAssignments((prev) => prev.filter((item) => item.id !== assignment.id))
    setDeleteTarget(null)
    setToast('Assignment deleted.')
    emitAlert({ type: 'info', title: 'Assignment deleted', message: 'The assignment was removed.' })
    setTimeout(() => setToast(''), 3000)
  }

  const openEdit = (assignment: Assignment) => {
    setEditingAssignment(assignment)
    if (assignment.assignedToType === 'department') {
      setDepartmentModalOpen(true)
    } else {
      setStaffModalOpen(true)
    }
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
          department="Influenza"
          notifications={1}
          notificationsList={[{ title: 'New survey ready for assignment.', time: 'Just now' }]}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <div className="flex-1 overflow-y-auto px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">Survey Assignments</h1>
              <p className="text-sm text-slate-500">
                Assign surveys to departments or specific staff members
              </p>
            </div>
            <button
              type="button"
              onClick={handleRefresh}
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-primary/40 hover:bg-primary/10"
              aria-label="Refresh"
            >
              <RefreshCcw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            </button>
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
                value={filterSurvey}
                onChange={(event) => {
                  setFilterSurvey(event.target.value)
                  setPage(1)
                }}
              >
                <option>All Surveys</option>
                {surveys.map((survey) => (
                  <option key={survey}>{survey}</option>
                ))}
              </select>
              <select
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value as 'start' | 'end')
                  setPage(1)
                }}
              >
                <option value="start">Start Date</option>
                <option value="end">End Date</option>
              </select>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setEditingAssignment(null)
                  setDepartmentModalOpen(true)
                }}
              >
                Assign to Department
              </Button>
              <Button
                onClick={() => {
                  setEditingAssignment(null)
                  setStaffModalOpen(true)
                }}
              >
                Assign to Staff
              </Button>
            </div>
          </div>

          <AssignmentsTable
            data={visibleAssignments}
            page={page}
            pageSize={pageSize}
            total={total}
            onEdit={openEdit}
            onDelete={(assignment) => setDeleteTarget(assignment)}
            onPrevPage={() => setPage((prev) => Math.max(1, prev - 1))}
            onNextPage={() => setPage((prev) => Math.min(totalPages, prev + 1))}
          />

          {toast && (
            <div className="fixed bottom-6 right-6 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white shadow-lg">
              {toast}
            </div>
          )}
        </div>
      </div>

      <AssignDepartmentModal
        open={departmentModalOpen}
        onClose={() => setDepartmentModalOpen(false)}
        onSubmit={handleSaveAssignment}
        surveys={surveys}
        departments={departments}
        editing={editingAssignment?.assignedToType === 'department' ? editingAssignment : null}
      />
      <AssignStaffModal
        open={staffModalOpen}
        onClose={() => setStaffModalOpen(false)}
        onSubmit={handleSaveAssignment}
        surveys={surveys}
        departments={departments}
        staffDirectory={staffDirectory}
        editing={editingAssignment?.assignedToType === 'staff' ? editingAssignment : null}
      />
      <DeleteAssignmentModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        assignment={deleteTarget}
        onConfirm={handleDeleteAssignment}
      />
    </div>
  )
}
