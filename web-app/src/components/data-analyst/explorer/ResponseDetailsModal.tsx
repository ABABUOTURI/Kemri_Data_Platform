'use client'

import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'

type ResponseDetailsModalProps = {
  open: boolean
  onClose: () => void
  response: Record<string, any> | null
}

export function ResponseDetailsModal({ open, onClose, response }: ResponseDetailsModalProps) {
  if (!response) return null

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Response Details"
      description="Full response grouped by sections."
      footer={
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      }
    >
      <div className="space-y-4 text-sm text-slate-600">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">Respondent Info</p>
          <div className="mt-2 space-y-1">
            <p>Name: {response.respondentName}</p>
            <p>Age: {response.age}</p>
            <p>Gender: {response.gender}</p>
            <p>Location: {response.location}</p>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase text-slate-400">Survey Answers</p>
          <div className="mt-2 space-y-1">
            <p>Q1: {response.q1}</p>
            <p>Q2: {response.q2}</p>
            <p>Q3: {response.q3}</p>
          </div>
        </div>
      </div>
    </Modal>
  )
}
