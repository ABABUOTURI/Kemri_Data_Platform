'use client'

import { useEffect, useMemo, useState } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Topbar } from '@/components/dashboard/Topbar'
import { CreateUserModal, type CreateUserPayload } from '@/components/admin/CreateUserModal'
import { UserStatsCards } from '@/components/admin/UserStatsCards'
import { UserTable, type UserRecord } from '@/components/admin/UserTable'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'
import { supabaseClient } from '@/lib/supabase/client'
import { emitAlert } from '@/lib/alerts'
import {
  ArrowUpDown,
  Filter,
  RefreshCcw,
  Search,
  UserPlus,
} from 'lucide-react'

const initialUsers: UserRecord[] = [
  {
    id: 'u-001',
    workId: 'MAL-000001',
    name: 'Grace Wanjiku',
    email: 'grace.wanjiku@gmail.com',
    phone: '+254 712 345 678',
    dateAdded: 'Mar 12, 2026',
    role: 'Supervisor',
    department: 'Malaria',
    status: 'Active',
  },
  {
    id: 'u-002',
    workId: 'HIV-000002',
    name: 'Peter Mwangi',
    email: 'peter.mwangi@gmail.com',
    phone: '+254 711 234 190',
    dateAdded: 'Mar 08, 2026',
    role: 'Analyst',
    department: 'HIV',
    status: 'Active',
  },
  {
    id: 'u-003',
    workId: 'TB-000001',
    name: 'Angela Otieno',
    email: 'angela.otieno@gmail.com',
    phone: '+254 722 556 902',
    dateAdded: 'Feb 27, 2026',
    role: 'Field Staff',
    department: 'TB',
    status: 'Inactive',
  },
  {
    id: 'u-004',
    workId: 'IT-000001',
    name: 'James Njoroge',
    email: 'james.njoroge@gmail.com',
    phone: '+254 701 112 440',
    dateAdded: 'Feb 18, 2026',
    role: 'Admin',
    department: 'IT',
    status: 'Active',
  },
  {
    id: 'u-005',
    workId: 'FLU-000001',
    name: 'Diana Atieno',
    email: 'diana.atieno@gmail.com',
    phone: '+254 733 221 908',
    dateAdded: 'Feb 10, 2026',
    role: 'Analyst',
    department: 'Influenza',
    status: 'Active',
  },
]

export default function AdminUsersPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<UserRecord | null>(null)
  const [resetUser, setResetUser] = useState<UserRecord | null>(null)
  const [searchValue, setSearchValue] = useState('')
  const [users, setUsers] = useState<UserRecord[]>(initialUsers)
  const [filterOpen, setFilterOpen] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments')
  const [sortBy, setSortBy] = useState<'date' | 'alphabet' | 'recent'>('recent')

  const [departments, setDepartments] = useState<string[]>([
    'All Departments',
    'Influenza',
    'Malaria',
    'HIV',
    'TB',
    'IT',
  ])

  useEffect(() => {
    if (typeof window === 'undefined') return null
    try {
      const stored = localStorage.getItem('kemri-departments')
      if (!stored) return null
      const parsed = JSON.parse(stored) as { name: string }[]
      const names = parsed.map((d) => d.name)
      if (names.length) {
        setDepartments(['All Departments', ...names])
      }
    } catch {
      // ignore
    }
  }, [])

  const getDepartmentCode = (department: string) => {
    const map: Record<string, string> = {
      IT: 'IT',
      Influenza: 'FLU',
      Malaria: 'MAL',
      HIV: 'HIV',
      TB: 'TB',
    }
    return map[department] ?? department.slice(0, 3).toUpperCase()
  }

  const getNextWorkId = (department: string) => {
    const code = getDepartmentCode(department)
    const prefix = `${code}-`
    const matches = users
      .filter((user) => user.department === department)
      .map((user) => user.workId)
      .filter((id) => id.startsWith(prefix))
      .map((id) => Number(id.replace(prefix, '')))
      .filter((value) => Number.isFinite(value))
    const nextNumber = (matches.length ? Math.max(...matches) : 0) + 1
    return `${prefix}${String(nextNumber).padStart(6, '0')}`
  }

  const filteredUsers = useMemo(() => {
    const term = searchValue.trim().toLowerCase()
    let filtered = users
    if (selectedDepartment !== 'All Departments') {
      filtered = filtered.filter((user) => user.department === selectedDepartment)
    }
    if (!term) return filtered
    return filtered.filter((user) =>
      [user.workId, user.name, user.email, user.phone, user.department, user.role]
        .join(' ')
        .toLowerCase()
        .includes(term)
    )
  }, [searchValue, users, selectedDepartment])

  const sortedUsers = useMemo(() => {
    const copy = [...filteredUsers]
    if (sortBy === 'alphabet') {
      return copy.sort((a, b) => a.name.localeCompare(b.name))
    }
    if (sortBy === 'date') {
      return copy.sort(
        (a, b) => new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime()
      )
    }
    return copy.sort(
      (a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime()
    )
  }, [filteredUsers, sortBy])

  const stats = useMemo(() => {
    const activeUsers = users.filter((user) => user.status === 'Active').length
    const inactiveUsers = users.filter((user) => user.status === 'Inactive').length
    const departments = new Set(users.map((user) => user.department))
    return {
      totalUsers: users.length,
      totalDepartments: departments.size,
      activeUsers,
      inactiveUsers,
    }
  }, [users])

  const handleCreateUser = async (payload: CreateUserPayload) => {
    const newUser: UserRecord = {
      id: crypto.randomUUID(),
      workId: payload.workId,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      dateAdded: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      }),
      role: payload.role,
      department: payload.department,
      status: payload.status,
    }

    setUsers((prev) => [newUser, ...prev])
    emitAlert({
      type: 'success',
      variant: 'expanded',
      title: 'User created',
      message: `${payload.name} has been added successfully.`,
    })

    try {
      if (supabaseClient) {
        await supabaseClient.from('users').insert({
          work_id: payload.workId,
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          role: payload.role,
          department: payload.department,
          status: payload.status,
        })
      }
    } catch (error) {
      // TODO: wire up toast + retry once Supabase schema is confirmed.
      // eslint-disable-next-line no-console
      console.warn('Supabase insert failed for user creation.', error)
      emitAlert({
        type: 'warning',
        variant: 'expanded',
        title: 'Sync pending',
        message: 'User was created locally. Server sync will be retried later.',
      })
    }
  }

  const handleUpdateUser = async (payload: CreateUserPayload) => {
    if (!editingUser) return
    setUsers((prev) =>
      prev.map((user) =>
        user.id === editingUser.id
          ? {
              ...user,
              name: payload.name,
              email: payload.email,
              phone: payload.phone,
              role: payload.role,
              department: payload.department,
              status: payload.status,
            }
          : user
      )
    )
    emitAlert({
      type: 'success',
      variant: 'expanded',
      title: 'User updated',
      message: `${payload.name} details were updated.`,
    })
  }

  const handleStatusChange = (user: UserRecord, status: 'Active' | 'Inactive') => {
    setUsers((prev) =>
      prev.map((item) => (item.id === user.id ? { ...item, status } : item))
    )
    emitAlert({
      type: status === 'Active' ? 'success' : 'warning',
      title: `User ${status === 'Active' ? 'activated' : 'deactivated'}`,
      message: `${user.name} is now ${status.toLowerCase()}.`,
    })
  }

  const handleResetPassword = (user: UserRecord) => {
    setResetUser(user)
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
          userName="John Doe"
          notifications={3}
          notificationsList={[
            { title: '2 users pending activation.', time: '20 mins ago' },
            { title: 'Department roles updated.', time: '2 hours ago' },
            { title: 'Password reset requested.', time: 'Yesterday' },
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              User Management
            </h1>
            <p className="text-sm text-slate-500">
              Manage access, roles, and activity across departments.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative w-full max-w-md">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Search users..."
                    value={searchValue}
                    onChange={(event) => setSearchValue(event.target.value)}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                      onClick={() => {
                        setFilterOpen((prev) => !prev)
                        setSortOpen(false)
                      }}
                    >
                      <Filter className="h-4 w-4" />
                      Filter
                    </Button>
                    {filterOpen && (
                      <div className="absolute left-0 top-11 z-20 w-56 rounded-xl border border-slate-200 bg-white p-3 text-sm shadow-lg">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                          Filter By Department
                        </p>
                        <div className="mt-2 space-y-1">
                          {departments.map((department) => (
                            <button
                              key={department}
                              type="button"
                              className={`w-full rounded-lg px-2 py-2 text-left ${
                                selectedDepartment === department
                                  ? 'bg-slate-100 text-slate-900'
                                  : 'text-slate-600 hover:bg-slate-50'
                              }`}
                              onClick={() => {
                                setSelectedDepartment(department)
                                setFilterOpen(false)
                              }}
                            >
                              {department}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="relative">
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 bg-transparent hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                      onClick={() => {
                        setSortOpen((prev) => !prev)
                        setFilterOpen(false)
                      }}
                    >
                      <ArrowUpDown className="h-4 w-4" />
                      Sort
                    </Button>
                    {sortOpen && (
                      <div className="absolute left-0 top-11 z-20 w-52 rounded-xl border border-slate-200 bg-white p-3 text-sm shadow-lg">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                          Sort By
                        </p>
                        <div className="mt-2 space-y-1">
                          {[
                            { id: 'date', label: 'Date' },
                            { id: 'alphabet', label: 'Alphabet' },
                            { id: 'recent', label: 'Recent Added' },
                          ].map((option) => (
                            <button
                              key={option.id}
                              type="button"
                              className={`w-full rounded-lg px-2 py-2 text-left ${
                                sortBy === option.id
                                  ? 'bg-slate-100 text-slate-900'
                                  : 'text-slate-600 hover:bg-slate-50'
                              }`}
                              onClick={() => {
                                setSortBy(option.id as typeof sortBy)
                                setSortOpen(false)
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
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Refresh page"
                  onClick={() => window.location.reload()}
                >
                  <RefreshCcw className="h-4 w-4" />
                </Button>
                <Button className="gap-2" onClick={() => setCreateOpen(true)}>
                  <UserPlus className="h-4 w-4" />
                  Create User
                </Button>
              </div>
            </div>

            <UserStatsCards {...stats} />

            <div className="space-y-3">
              <UserTable
                data={sortedUsers}
                onEdit={(user) => setEditingUser(user)}
                onDeactivate={(user) => handleStatusChange(user, 'Inactive')}
                onActivate={(user) => handleStatusChange(user, 'Active')}
                onResetPassword={handleResetPassword}
              />
            </div>
          </div>
        </div>
      </div>

      <CreateUserModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        getNextWorkId={getNextWorkId}
        onSubmit={handleCreateUser}
      />
      <CreateUserModal
        open={Boolean(editingUser)}
        onClose={() => setEditingUser(null)}
        mode="edit"
        initialValues={
          editingUser
            ? {
                workId: editingUser.workId,
                name: editingUser.name,
                email: editingUser.email,
                phone: editingUser.phone,
                role: editingUser.role,
                department: editingUser.department,
                status: editingUser.status,
              }
            : undefined
        }
        onSubmit={handleUpdateUser}
      />
      <Modal
        open={Boolean(resetUser)}
        onClose={() => setResetUser(null)}
        title="Reset Password"
        description={`Send a password reset link to ${resetUser?.email ?? ''}?`}
        footer={
          <>
            <Button variant="outline" onClick={() => setResetUser(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setResetUser(null)
                emitAlert({
                  type: 'info',
                  variant: 'expanded',
                  title: 'Reset link sent',
                  message: `Password reset instructions sent to ${resetUser?.email ?? 'user'}.`,
                })
              }}
            >
              Send Reset Link
            </Button>
          </>
        }
      >
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
          This is a mock action. No real email will be sent until the backend is connected.
        </div>
      </Modal>
    </div>
  )
}

