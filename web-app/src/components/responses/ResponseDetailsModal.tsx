'use client'

import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import type { ResponseRecord } from '@/components/responses/ResponseTable'

type ResponseDetailsModalProps = {
  open: boolean
  onClose: () => void
  response: ResponseRecord | null
}

export function ResponseDetailsModal({ open, onClose, response }: ResponseDetailsModalProps) {
  if (!response) return null

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Response Details"
      description="Read-only response summary for the selected survey submission."
      footer={
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      }
    >
      <div className="space-y-3 text-sm text-slate-600">
        <div className="flex items-center justify-between">
          <span className="text-slate-500">Survey</span>
          <span className="font-medium text-slate-900">{response.surveyName}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500">Field Staff</span>
          <span className="font-medium text-slate-900">{response.fieldStaffName}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500">Department</span>
          <span className="font-medium text-slate-900">{response.department}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-500">Submitted</span>
          <span className="font-medium text-slate-900">{response.submittedAt}</span>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500">
          Full response details will be rendered here once connected to the survey runtime data.
        </div>
      </div>
    </Modal>
  )
}
