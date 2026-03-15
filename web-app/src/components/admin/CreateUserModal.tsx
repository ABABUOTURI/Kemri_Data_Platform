'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'

export type CreateUserPayload = {
  workId: string
  name: string
  email: string
  phone: string
  role: string
  department: string
  status: 'Active' | 'Inactive'
}

type CreateUserModalProps = {
  open: boolean
  onClose: () => void
  mode?: 'create' | 'edit'
  initialValues?: CreateUserPayload
  getNextWorkId?: (department: string) => string
  onSubmit: (payload: CreateUserPayload) => Promise<void>
}

const roles = ['Admin', 'Supervisor', 'Analyst', 'Field Staff']
const departments = ['Influenza', 'Malaria', 'HIV', 'TB', 'IT']

const inputClasses =
  'h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

export function CreateUserModal({
  open,
  onClose,
  mode = 'create',
  initialValues,
  getNextWorkId,
  onSubmit,
}: CreateUserModalProps) {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [formState, setFormState] = React.useState<CreateUserPayload>({
    workId: '',
    name: '',
    email: '',
    phone: '',
    role: roles[0],
    department: departments[0],
    status: 'Active',
  })

  React.useEffect(() => {
    if (!open) return
    if (initialValues) {
      setFormState(initialValues)
      return
    }
    const nextWorkId = getNextWorkId?.(departments[0]) ?? ''
    setFormState((prev) => ({ ...prev, workId: nextWorkId, department: departments[0] }))
  }, [open, initialValues, getNextWorkId])

  const updateField = <K extends keyof CreateUserPayload>(field: K, value: CreateUserPayload[K]) => {
    setFormState((prev) => ({ ...prev, [field]: value }))
  }

  const handleDepartmentChange = (department: string) => {
    const nextWorkId = getNextWorkId?.(department) ?? formState.workId
    setFormState((prev) => ({
      ...prev,
      department,
      workId: mode === 'create' ? nextWorkId : prev.workId,
    }))
  }

  const handleRoleChange = (role: string) => {
    if (role === 'Admin') {
      const nextWorkId = getNextWorkId?.('IT') ?? formState.workId
      setFormState((prev) => ({
        ...prev,
        role,
        department: 'IT',
        workId: mode === 'create' ? nextWorkId : prev.workId,
      }))
      return
    }
    setFormState((prev) => ({ ...prev, role }))
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      await onSubmit(formState)
      if (mode === 'create') {
        setFormState({
          workId: '',
          name: '',
          email: '',
          phone: '',
          role: roles[0],
          department: departments[0],
          status: 'Active',
        })
      }
      onClose()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mode === 'edit' ? 'Edit User' : 'Create User'}
      description={
        mode === 'edit' ? 'Update user information.' : 'Add a new user to the platform.'
      }
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="create-user-form" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : mode === 'edit' ? 'Save Changes' : 'Create User'}
          </Button>
        </>
      }
    >
      <form id="create-user-form" className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
        <label className="space-y-2 text-sm text-slate-600">
          Work ID
          <input
            className={inputClasses}
            value={formState.workId}
            readOnly
            placeholder="WRK-001"
            required
          />
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Name
          <input
            className={inputClasses}
            value={formState.name}
            onChange={(event) => updateField('name', event.target.value)}
            placeholder="Jane Doe"
            required
          />
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Email
          <input
            type="email"
            className={inputClasses}
            value={formState.email}
            onChange={(event) => updateField('email', event.target.value)}
            placeholder="jane@kemri.go.ke"
            required
          />
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Phone
          <input
            className={inputClasses}
            value={formState.phone}
            onChange={(event) => updateField('phone', event.target.value)}
            placeholder="+254 712 345 678"
            required
          />
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Role
          <select
            className={inputClasses}
            value={formState.role}
            onChange={(event) => handleRoleChange(event.target.value)}
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Department
          <select
            className={inputClasses}
            value={formState.department}
            onChange={(event) => handleDepartmentChange(event.target.value)}
            disabled={formState.role === 'Admin'}
          >
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Status
          <select
            className={inputClasses}
            value={formState.status}
            onChange={(event) => updateField('status', event.target.value as CreateUserPayload['status'])}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </label>
      </form>
    </Modal>
  )
}
