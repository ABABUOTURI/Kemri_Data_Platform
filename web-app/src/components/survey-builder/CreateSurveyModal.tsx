'use client'

import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import type { SurveyStatus } from '@/components/survey-builder/SurveyTable'

export type CreateSurveyPayload = {
  title: string
  description: string
  department: string
  startDate: string
  endDate?: string
  status: SurveyStatus
}

type CreateSurveyModalProps = {
  open: boolean
  department: string
  mode?: 'create' | 'edit'
  initialValues?: CreateSurveyPayload
  onClose: () => void
  onSubmit: (payload: CreateSurveyPayload) => void
}

export function CreateSurveyModal({
  open,
  department,
  mode = 'create',
  initialValues,
  onClose,
  onSubmit,
}: CreateSurveyModalProps) {
  const values = initialValues ?? {
    title: '',
    description: '',
    department,
    startDate: '',
    endDate: '',
    status: 'draft' as SurveyStatus,
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mode === 'edit' ? 'Edit Survey' : 'Create Survey'}
      description="Define survey details and schedule."
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="survey-form">
            Save
          </Button>
        </>
      }
    >
      <form
        id="survey-form"
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault()
          const formData = new FormData(event.currentTarget)
          onSubmit({
            title: String(formData.get('title') ?? ''),
            description: String(formData.get('description') ?? ''),
            department: String(formData.get('department') ?? department),
            startDate: String(formData.get('startDate') ?? ''),
            endDate: String(formData.get('endDate') ?? ''),
            status: (formData.get('status') as SurveyStatus) ?? 'draft',
          })
        }}
      >
        <label className="space-y-2 text-sm text-slate-600 sm:col-span-2">
          Survey Title
          <input
            name="title"
            defaultValue={values.title}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            required
          />
        </label>
        <label className="space-y-2 text-sm text-slate-600 sm:col-span-2">
          Description
          <textarea
            name="description"
            defaultValue={values.description}
            className="min-h-[90px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Department
          <input
            name="department"
            defaultValue={values.department}
            className="h-10 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 text-sm text-slate-700"
            readOnly
          />
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Effective Date
          <input
            type="date"
            name="startDate"
            defaultValue={values.startDate}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            required
          />
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Expiry Date (optional)
          <input
            type="date"
            name="endDate"
            defaultValue={values.endDate}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Status
          <select
            name="status"
            defaultValue={values.status}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </label>
      </form>
    </Modal>
  )
}
