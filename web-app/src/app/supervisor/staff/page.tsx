'use client'

import { useMemo, useState } from 'react'
import { RefreshCcw } from 'lucide-react'
import { SupervisorSidebar } from '@/components/supervisor/SupervisorSidebar'
import { SupervisorTopbar } from '@/components/supervisor/SupervisorTopbar'
import { StaffTable, type FieldStaff } from '@/components/staff/StaffTable'
import { NotificationDialog } from '@/components/staff/NotificationDialog'
import { BroadcastDialog } from '@/components/staff/BroadcastDialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { emitAlert } from '@/lib/alerts'

const mockStaff: FieldStaff[] = [
  {
    id: 's1',
    name: 'John Mwangi',
    workId: 'KEMRI001',
    department: 'Influenza',
    lastActive: '2026-03-21 08:40',
    responsesSubmitted: 120,
    performanceRating: 5,
    status: 'active',
  },
  {
    id: 's2',
    name: 'Aisha Njeri',
    workId: 'KEMRI002',
    department: 'Influenza',
    lastActive: '2026-03-20 15:10',
    responsesSubmitted: 78,
    performanceRating: 4,
    status: 'active',
  },
  {
    id: 's3',
    name: 'Peter Otieno',
    workId: 'KEMRI003',
    department: 'Influenza',
    lastActive: '2026-03-18 09:25',
    responsesSubmitted: 30,
    performanceRating: 2,
    status: 'inactive',
  },
  {
    id: 's4',
    name: 'Grace Wambui',
    workId: 'KEMRI004',
    department: 'Influenza',
    lastActive: '2026-03-21 07:05',
    responsesSubmitted: 45,
    performanceRating: 3,
    status: 'active',
  },
  {
    id: 's5',
    name: 'David Ouma',
    workId: 'KEMRI005',
    department: 'Influenza',
    lastActive: '2026-03-20 12:20',
    responsesSubmitted: 68,
    performanceRating: 4,
    status: 'active',
  },
  {
    id: 's6',
    name: 'Faith Kiplagat',
    workId: 'KEMRI006',
    department: 'Influenza',
    lastActive: '2026-03-19 10:05',
    responsesSubmitted: 24,
    performanceRating: 2,
    status: 'inactive',
  },
  {
    id: 's7',
    name: 'Brian Otieno',
    workId: 'KEMRI007',
    department: 'Influenza',
    lastActive: '2026-03-21 06:40',
    responsesSubmitted: 98,
    performanceRating: 5,
    status: 'active',
  },
  {
    id: 's8',
    name: 'Mercy Wairimu',
    workId: 'KEMRI008',
    department: 'Influenza',
    lastActive: '2026-03-18 18:22',
    responsesSubmitted: 12,
    performanceRating: 1,
    status: 'inactive',
  },
  {
    id: 's9',
    name: 'Kevin Musyoka',
    workId: 'KEMRI009',
    department: 'Influenza',
    lastActive: '2026-03-21 09:05',
    responsesSubmitted: 55,
    performanceRating: 3,
    status: 'active',
  },
  {
    id: 's10',
    name: 'Esther Achieng',
    workId: 'KEMRI010',
    department: 'Influenza',
    lastActive: '2026-03-17 15:50',
    responsesSubmitted: 40,
    performanceRating: 3,
    status: 'active',
  },
]

const ratingOptions = ['All Ratings', '1', '2', '3', '4', '5']

export default function SupervisorStaffPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [staff, setStaff] = useState<FieldStaff[]>(mockStaff)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | FieldStaff['status']>('all')
  const [filterRating, setFilterRating] = useState('All Ratings')
  const [sortBy, setSortBy] = useState<'lastActive' | 'responses' | 'rating'>('lastActive')
  const [page, setPage] = useState(1)
  const pageSize = 10
  const [toast, setToast] = useState('')
  const [selectedStaff, setSelectedStaff] = useState<FieldStaff | null>(null)
  const [notifyOpen, setNotifyOpen] = useState(false)
  const [broadcastOpen, setBroadcastOpen] = useState(false)

  const currentUserDepartment = useMemo(() => {
    if (typeof window === 'undefined') return ''
    const fromWindow = (window as any)?.currentUser?.department as string | undefined
    const fromStorage = localStorage.getItem('kemri-current-department') ?? undefined
    return fromWindow || fromStorage || 'Influenza'
  }, [])

  const departmentStaff = useMemo(() => {
    return staff.filter((member) => member.department === currentUserDepartment)
  }, [staff, currentUserDepartment])

  const filteredStaff = useMemo(() => {
    let data = departmentStaff
    if (search.trim()) {
      const query = search.trim().toLowerCase()
      data = data.filter(
        (member) =>
          member.name.toLowerCase().includes(query) || member.workId.toLowerCase().includes(query)
      )
    }
    if (filterStatus !== 'all') {
      data = data.filter((member) => member.status === filterStatus)
    }
    if (filterRating !== 'All Ratings') {
      data = data.filter((member) => member.performanceRating === Number(filterRating))
    }
    data = [...data].sort((a, b) => {
      if (sortBy === 'responses') return b.responsesSubmitted - a.responsesSubmitted
      if (sortBy === 'rating') return b.performanceRating - a.performanceRating
      return new Date(b.lastActive).getTime() - new Date(a.lastActive).getTime()
    })
    return data
  }, [departmentStaff, search, filterStatus, filterRating, sortBy])

  const total = filteredStaff.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const visibleStaff = filteredStaff.slice((page - 1) * pageSize, page * pageSize)

  const handleRefresh = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 800)
  }

  const handleNotify = (message: string) => {
    setToast(`Notification sent to ${selectedStaff?.name ?? 'staff'}.`)
    emitAlert({
      type: 'success',
      title: 'Notification sent',
      message: `Message delivered to ${selectedStaff?.name ?? 'staff'}.`,
    })
    setNotifyOpen(false)
    setTimeout(() => setToast(''), 2500)
  }

  const handleBroadcast = (message: string) => {
    setToast(`Broadcast sent to ${currentUserDepartment} team.`)
    emitAlert({
      type: 'success',
      title: 'Broadcast sent',
      message: `${currentUserDepartment} team notified.`,
    })
    setBroadcastOpen(false)
    setTimeout(() => setToast(''), 2500)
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
          notificationsList={[{ title: 'Field staff active today.', time: 'Just now' }]}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <div className="flex-1 overflow-y-auto px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">Field Staff</h1>
              <p className="text-sm text-slate-500">
                Manage and monitor your field team performance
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

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="min-w-[200px]">
                <Input
                  placeholder="Search by name or work ID"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value)
                    setPage(1)
                  }}
                />
              </div>
              <select
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
                value={filterStatus}
                onChange={(event) => {
                  setFilterStatus(event.target.value as FieldStaff['status'] | 'all')
                  setPage(1)
                }}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
              <select
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
                value={filterRating}
                onChange={(event) => {
                  setFilterRating(event.target.value)
                  setPage(1)
                }}
              >
                {ratingOptions.map((rating) => (
                  <option key={rating}>{rating}</option>
                ))}
              </select>
              <select
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value as typeof sortBy)
                  setPage(1)
                }}
              >
                <option value="lastActive">Last Active</option>
                <option value="responses">Responses Submitted</option>
                <option value="rating">Performance Rating</option>
              </select>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setToast('Export started.')
                  emitAlert({
                    type: 'info',
                    title: 'Export started',
                    message: 'Preparing staff data for download.',
                  })
                }}
              >
                Export Staff Data
              </Button>
              <Button onClick={() => setBroadcastOpen(true)}>Send Broadcast Notification</Button>
            </div>
          </div>

          {loading && (
            <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500">
              Loading staff...
            </div>
          )}

          <StaffTable
            data={visibleStaff}
            page={page}
            pageSize={pageSize}
            total={total}
            onNotify={(member) => {
              setSelectedStaff(member)
              setNotifyOpen(true)
            }}
            onView={(member) => {
              setToast(`Viewing ${member.name} profile soon.`)
              emitAlert({
                type: 'info',
                title: 'Profile access',
                message: `Opening ${member.name} details.`,
              })
              setTimeout(() => setToast(''), 2500)
            }}
            onPrevPage={() => setPage((prev) => Math.max(1, prev - 1))}
            onNextPage={() => setPage((prev) => Math.min(totalPages, prev + 1))}
          />
        </div>
      </div>

      <NotificationDialog
        open={notifyOpen}
        onClose={() => setNotifyOpen(false)}
        onSend={handleNotify}
        staffName={selectedStaff?.name}
      />
      <BroadcastDialog
        open={broadcastOpen}
        onClose={() => setBroadcastOpen(false)}
        onSend={handleBroadcast}
        department={currentUserDepartment || 'your department'}
      />

      {toast && (
        <div className="fixed bottom-6 right-6 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  )
}
