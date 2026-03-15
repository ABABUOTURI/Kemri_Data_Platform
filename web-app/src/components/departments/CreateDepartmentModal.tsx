'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'

export type CreateDepartmentPayload = {
  name: string
  supervisor: string
  status: 'Active' | 'Inactive'
  description: string
}

type CreateDepartmentModalProps = {
  open: boolean
  onClose: () => void
  onSubmit: (payload: CreateDepartmentPayload) => Promise<void>
  supervisors: string[]
}

const inputClasses =
  'h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

export function CreateDepartmentModal({
  open,
  onClose,
  onSubmit,
  supervisors,
}: CreateDepartmentModalProps) {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [formState, setFormState] = React.useState<CreateDepartmentPayload>({
    name: '',
    supervisor: supervisors[0] ?? 'Unassigned',
    status: 'Active',
    description: '',
  })

  React.useEffect(() => {
    if (!open) return
    setFormState((prev) => ({
      ...prev,
      supervisor: supervisors[0] ?? 'Unassigned',
    }))
  }, [open, supervisors])

  const updateField = <K extends keyof CreateDepartmentPayload>(
    field: K,
    value: CreateDepartmentPayload[K]
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      await onSubmit(formState)
      setFormState({
        name: '',
        supervisor: supervisors[0] ?? 'Unassigned',
        status: 'Active',
        description: '',
      })
      onClose()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Create Department"
      description="Register a new department and assign a supervisor."
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="create-department-form" disabled={isSubmitting}>
            {isSubmitting ? 'Creating...' : 'Create Department'}
          </Button>
        </>
      }
    >
      <form
        id="create-department-form"
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={handleSubmit}
      >
        <label className="space-y-2 text-sm text-slate-600 sm:col-span-2">
          Department Name
          <input
            className={inputClasses}
            value={formState.name}
            onChange={(event) => updateField('name', event.target.value)}
            placeholder="New Department"
            required
          />
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Supervisor
          <select
            className={inputClasses}
            value={formState.supervisor}
            onChange={(event) => updateField('supervisor', event.target.value)}
          >
            {supervisors.map((supervisor) => (
              <option key={supervisor} value={supervisor}>
                {supervisor}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Status
          <select
            className={inputClasses}
            value={formState.status}
            onChange={(event) =>
              updateField('status', event.target.value as CreateDepartmentPayload['status'])
            }
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-600 sm:col-span-2">
          Description
          <textarea
            className="min-h-[90px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            value={formState.description}
            onChange={(event) => updateField('description', event.target.value)}
            placeholder="Brief description of the department."
          />
        </label>
      </form>
    </Modal>
  )
}
