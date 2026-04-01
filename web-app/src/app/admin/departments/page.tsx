'use client'

import { useEffect, useMemo, useState } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Topbar } from '@/components/dashboard/Topbar'
import { Button } from '@/components/ui/button'
import { supabaseClient } from '@/lib/supabase/client'
import { Modal } from '@/components/ui/modal'
import {
  DepartmentActivityCard,
  type DepartmentActivity,
} from '@/components/departments/DepartmentActivityCard'
import { DepartmentStatsCards } from '@/components/departments/DepartmentStatsCards'
import {
  DepartmentTable,
  type DepartmentRecord,
} from '@/components/departments/DepartmentTable'
import {
  CreateDepartmentModal,
  type CreateDepartmentPayload,
} from '@/components/departments/CreateDepartmentModal'
import { Filter, Plus, Search } from 'lucide-react'
import { emitAlert } from '@/lib/alerts'

export default function AdminDepartmentsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [departments, setDepartments] = useState<DepartmentRecord[]>([])
  const [searchValue, setSearchValue] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [filterOption, setFilterOption] = useState<'all' | 'active' | 'inactive'>('all')
  const [notification, setNotification] = useState<string | null>(null)
  const [actionModal, setActionModal] = useState<{
    type: 'supervisor' | 'edit'
    department: DepartmentRecord
  } | null>(null)
  const [departmentSyncReady, setDepartmentSyncReady] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (typeof window === 'undefined') return
    setDepartmentSyncReady(true)
  }, [])

  useEffect(() => {
    let isMounted = true
    async function fetchDepartments() {
      if (!supabaseClient) {
        setLoading(false)
        return
      }
      try {
        const { data } = await supabaseClient
          .from('departments')
          .select('id, name, description, created_at')
          .order('created_at', { ascending: false })

        if (!isMounted) return
        const mapped =
          data?.map((dept) => ({
            id: dept.id,
            name: dept.name,
            supervisor: 'Pending',
            staffCount: 0,
            status: 'Active' as const,
            details: dept.description ?? 'No description',
          })) ?? []
        setDepartments(mapped)
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    fetchDepartments()
    return () => {
      isMounted = false
    }
  }, [])

  const supervisors = useMemo(
    () => ['Grace Wanjiku', 'Peter Mwangi', 'Angela Otieno', 'Diana Atieno', 'James Njoroge'],
    []
  )

  const filteredDepartments = useMemo(() => {
    const term = searchValue.trim().toLowerCase()
    let filtered = departments
    if (filterOption === 'active') {
      filtered = filtered.filter((dept) => dept.status === 'Active')
    }
    if (filterOption === 'inactive') {
      filtered = filtered.filter((dept) => dept.status === 'Inactive')
    }
    if (!term) return filtered
    return filtered.filter((dept) => dept.name.toLowerCase().includes(term))
  }, [departments, filterOption, searchValue])

  const stats = useMemo(() => {
    const activeDepartments = departments.filter((dept) => dept.status === 'Active').length
    return { activeDepartments, totalDepartments: departments.length }
  }, [departments])

  const activityData: DepartmentActivity[] = useMemo(
    () =>
      departments.map((dept) => ({
        name: dept.name,
        progress: Math.min(100, dept.staffCount * 2),
        staffCount: dept.staffCount,
      })),
    [departments]
  )

  useEffect(() => {
    if (!departmentSyncReady || typeof window === 'undefined') return
    const payload = departments.map((dept) => ({
      name: dept.name,
      code:
        dept.name.toUpperCase() === 'IT'
          ? 'IT'
          : dept.name.toLowerCase() === 'influenza'
            ? 'FLU'
            : dept.name.toLowerCase() === 'tuberculosis'
              ? 'TB'
              : dept.name.slice(0, 3).toUpperCase(),
    }))
    try {
      localStorage.setItem('kemri-departments', JSON.stringify(payload))
    } catch {
      // ignore
    }
  }, [departments, departmentSyncReady])

  const handleCreateDepartment = async (payload: CreateDepartmentPayload) => {
    const getCode = (name: string) => {
      if (name.toUpperCase() === 'IT') return 'IT'
      if (name.toLowerCase() === 'influenza') return 'FLU'
      if (name.toLowerCase() === 'tuberculosis') return 'TB'
      return name.slice(0, 3).toUpperCase()
    }
    const newDepartment: DepartmentRecord = {
      id: crypto.randomUUID(),
      name: payload.name,
      supervisor: payload.supervisor,
      staffCount: Math.floor(Math.random() * 30) + 10,
      status: payload.status,
      details: payload.description || 'New department',
    }

    setDepartments((prev) => [newDepartment, ...prev])
    setNotification('Department created successfully.')
    emitAlert({
      type: 'success',
      variant: 'expanded',
      title: 'Department created',
      message: `${payload.name} has been added.`,
    })

    try {
      if (supabaseClient) {
        await supabaseClient.from('departments').insert({
          name: payload.name,
          code: getCode(payload.name),
          supervisor: payload.supervisor,
          status: payload.status,
          description: payload.description,
        })
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.warn('Supabase insert failed for department creation.', error)
    }
  }

  const handleStatusChange = (department: DepartmentRecord, status: 'Active' | 'Inactive') => {
    setDepartments((prev) =>
      prev.map((item) => (item.id === department.id ? { ...item, status } : item))
    )
    setNotification(`Department ${status === 'Active' ? 'activated' : 'deactivated'}.`)
    emitAlert({
      type: status === 'Active' ? 'success' : 'warning',
      title: `Department ${status === 'Active' ? 'activated' : 'deactivated'}`,
      message: `${department.name} is now ${status.toLowerCase()}.`,
    })
  }

  const handleAssignSupervisor = (department: DepartmentRecord) => {
    setActionModal({ type: 'supervisor', department })
  }

  const handleEditDetails = (department: DepartmentRecord) => {
    setActionModal({ type: 'edit', department })
  }

  const handleSaveSupervisor = (supervisor: string) => {
    if (!actionModal) return
    setDepartments((prev) =>
      prev.map((dept) =>
        dept.id === actionModal.department.id ? { ...dept, supervisor } : dept
      )
    )
    setActionModal(null)
    setNotification('Supervisor updated successfully.')
    emitAlert({
      type: 'success',
      title: 'Supervisor updated',
      message: `${supervisor} assigned to ${actionModal.department.name}.`,
    })
  }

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
          notifications={2}
          notificationsList={[
            { title: 'Department summary updated.', time: '30 mins ago' },
            { title: 'New supervisor assigned.', time: 'Yesterday' },
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Department Management
              </h1>
              <p className="text-sm text-slate-500">
                Track department performance and assign supervisors.
              </p>
            </div>
            <Button className="gap-2 sm:self-start" onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              Create Department
            </Button>
          </div>

          <div className="space-y-6">
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)]">
              <div className="space-y-4">
                <DepartmentStatsCards {...stats} />
                <div className="rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative w-full max-w-md">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                        placeholder="Search departments"
                        value={searchValue}
                        onChange={(event) => setSearchValue(event.target.value)}
                      />
                    </div>
                    <div className="relative">
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-transparent hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                        onClick={() => setFilterOpen((prev) => !prev)}
                      >
                        <Filter className="h-4 w-4" />
                        Filter
                      </Button>
                      {filterOpen && (
                        <div className="absolute left-0 top-11 z-20 w-56 rounded-xl border border-slate-200 bg-white p-3 text-sm shadow-lg">
                          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                            Filter Options
                          </p>
                          <div className="mt-2 space-y-1">
                            {[
                              { id: 'all', label: 'All' },
                              { id: 'active', label: 'Status: Active' },
                              { id: 'inactive', label: 'Status: Inactive' },
                              { id: 'supervisor', label: 'Supervisor' },
                              { id: 'size', label: 'Department Size' },
                            ].map((option) => (
                              <button
                                key={option.id}
                                type="button"
                                className={`w-full rounded-lg px-2 py-2 text-left ${
                                  filterOption === option.id
                                    ? 'bg-slate-100 text-slate-900'
                                    : 'text-slate-600 hover:bg-slate-50'
                                }`}
                                onClick={() => {
                                  if (option.id === 'supervisor' || option.id === 'size') {
                                    setNotification(
                                      `${option.label} filtering is available after data integration.`
                                    )
                                    setFilterOpen(false)
                                    return
                                  }
                                  setFilterOption(option.id as typeof filterOption)
                                  setFilterOpen(false)
                                }}
                              >
                                {option.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <DepartmentActivityCard departments={activityData} />
            </div>

            {notification && (
              <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                {notification}
              </div>
            )}

            {loading ? (
              <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
                Loading departments...
              </div>
            ) : filteredDepartments.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
                No departments yet. Create your first department to get started.
              </div>
            ) : (
              <DepartmentTable
                data={filteredDepartments}
                onAssignSupervisor={handleAssignSupervisor}
                onEditDetails={handleEditDetails}
                onActivate={(department) => handleStatusChange(department, 'Active')}
                onDeactivate={(department) => handleStatusChange(department, 'Inactive')}
              />
            )}
          </div>
        </div>
      </div>

      <CreateDepartmentModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSubmit={handleCreateDepartment}
        supervisors={supervisors}
      />

      <Modal
        open={Boolean(actionModal)}
        onClose={() => setActionModal(null)}
        title={actionModal?.type === 'edit' ? 'Edit Details' : 'Assign Supervisor'}
        description={
          actionModal?.type === 'edit'
            ? 'Update department details.'
            : 'Select a supervisor for this department.'
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setActionModal(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!actionModal) return
                if (actionModal.type === 'edit') {
                  setDepartments((prev) =>
                    prev.map((dept) =>
                      dept.id === actionModal.department.id
                        ? { ...dept, details: `${dept.details} (Updated)` }
                        : dept
                    )
                  )
                  setNotification('Department details updated.')
                  emitAlert({
                    type: 'success',
                    title: 'Department updated',
                    message: `${actionModal.department.name} details updated.`,
                  })
                  setActionModal(null)
                  return
                }
                handleSaveSupervisor(supervisors[0])
              }}
            >
              Save
            </Button>
          </>
        }
      >
        {actionModal?.type === 'edit' ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            This is a placeholder editor. Full edit form will be enabled with backend integration.
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            For now this assigns the first supervisor in the list. Full selection UI will come
            with backend integration.
          </div>
        )}
      </Modal>
    </div>
  )
}
