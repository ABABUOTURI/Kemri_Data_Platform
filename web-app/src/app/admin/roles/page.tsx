'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Topbar } from '@/components/dashboard/Topbar'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import {
  RoleTable,
  type RoleRecord,
} from '@/components/roles/RoleTable'
import {
  CreateRoleModal,
  type CreateRolePayload,
} from '@/components/roles/CreateRoleModal'
import type { Permission } from '@/components/roles/RoleRowActions'
import { emitAlert } from '@/lib/alerts'

const initialRoles: RoleRecord[] = [
  {
    id: 1,
    role: 'Administrator',
    permissions: ['Create Survey', 'Delete Survey', 'Edit Survey', 'Export Data', 'Manage Users'],
  },
  {
    id: 2,
    role: 'Supervisor',
    permissions: ['Create Survey', 'Edit Survey', 'Export Data'],
  },
  {
    id: 3,
    role: 'Analyst',
    permissions: ['Export Data'],
  },
  {
    id: 4,
    role: 'Field Staff',
    permissions: ['Collect Data', 'Perform Surveys'],
  },
]

export default function AdminRolesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [createOpen, setCreateOpen] = useState(false)
  const [roles, setRoles] = useState<RoleRecord[]>(initialRoles)
  const [page, setPage] = useState(1)
  const pageSize = 10

  const handleCreateRole = (payload: CreateRolePayload) => {
    if (!payload.role) return
    setRoles((prev) => [
      {
        id: prev.length ? Math.max(...prev.map((role) => role.id)) + 1 : 1,
        role: payload.role,
        permissions: payload.permissions,
      },
      ...prev,
    ])
    emitAlert({
      type: 'success',
      variant: 'expanded',
      title: 'Role created',
      message: `${payload.role} role has been added.`,
    })
  }

  const handleTogglePermission = (roleId: number, permission: Permission) => {
    setRoles((prev) =>
      prev.map((role) =>
        role.id === roleId
          ? {
              ...role,
              permissions: role.permissions.includes(permission)
                ? role.permissions.filter((item) => item !== permission)
                : [...role.permissions, permission],
            }
          : role
      )
    )
    emitAlert({
      type: 'info',
      title: 'Permission updated',
      message: `Permission "${permission}" was updated.`,
    })
  }

  const total = roles.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const pagedRoles = roles.slice((page - 1) * pageSize, page * pageSize)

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
            { title: 'Permissions updated.', time: '1 hour ago' },
            { title: 'New role created.', time: 'Yesterday' },
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Role & Permission Management
            </h1>
            <Button className="gap-2" onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              Add New Role
            </Button>
          </div>

          <div className="space-y-6">
            <RoleTable
              data={pagedRoles}
              page={page}
              pageSize={pageSize}
              total={total}
              onPrevPage={() => setPage((prev) => Math.max(1, prev - 1))}
              onNextPage={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              onTogglePermission={handleTogglePermission}
            />
          </div>
        </div>
      </div>

      <CreateRoleModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onSubmit={handleCreateRole}
      />
    </div>
  )
}
