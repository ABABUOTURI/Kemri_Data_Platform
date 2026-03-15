'use client'

import * as React from 'react'
import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import type { Permission } from '@/components/roles/RoleRowActions'

const PERMISSIONS: Permission[] = [
  'Create Survey',
  'Delete Survey',
  'Edit Survey',
  'Export Data',
  'Manage Users',
  'Collect Data',
  'Perform Surveys',
]

export type CreateRolePayload = {
  role: string
  permissions: Permission[]
}

type CreateRoleModalProps = {
  open: boolean
  onClose: () => void
  onSubmit: (payload: CreateRolePayload) => void
}

export function CreateRoleModal({ open, onClose, onSubmit }: CreateRoleModalProps) {
  const [roleName, setRoleName] = React.useState('')
  const [selectedPermissions, setSelectedPermissions] = React.useState<Permission[]>([])

  React.useEffect(() => {
    if (!open) return
    setRoleName('')
    setSelectedPermissions([])
  }, [open])

  const togglePermission = (permission: Permission) => {
    setSelectedPermissions((prev) =>
      prev.includes(permission) ? prev.filter((item) => item !== permission) : [...prev, permission]
    )
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    onSubmit({ role: roleName.trim(), permissions: selectedPermissions })
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Create Role"
      description="Define a new role and assign permissions."
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="create-role-form" disabled={!roleName.trim()}>
            Create Role
          </Button>
        </>
      }
    >
      <form id="create-role-form" className="space-y-4" onSubmit={handleSubmit}>
        <label className="space-y-2 text-sm text-slate-600">
          Role Name
          <input
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            placeholder="Role name"
            value={roleName}
            onChange={(event) => setRoleName(event.target.value)}
            required
          />
        </label>
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-700">Permissions</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {PERMISSIONS.map((permission) => {
              const checked = selectedPermissions.includes(permission)
              return (
                <label
                  key={permission}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                    checked
                      ? 'border-primary/40 bg-primary/10 text-primary'
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => togglePermission(permission)}
                    className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                  />
                  {permission}
                </label>
              )
            })}
          </div>
        </div>
      </form>
    </Modal>
  )
}
