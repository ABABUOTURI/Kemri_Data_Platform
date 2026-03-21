'use client'

import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import type { Assignment } from '@/components/survey-assignments/AssignmentsTable'

type DeleteAssignmentModalProps = {
  open: boolean
  onClose: () => void
  assignment: Assignment | null
  onConfirm: (assignment: Assignment) => void
}

export function DeleteAssignmentModal({
  open,
  onClose,
  assignment,
  onConfirm,
}: DeleteAssignmentModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Delete Assignment"
      description="This action cannot be undone."
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => assignment && onConfirm(assignment)}
          >
            Delete
          </Button>
        </>
      }
    >
      <p className="text-sm text-slate-600">
        Are you sure you want to delete the assignment for{' '}
        <span className="font-semibold text-slate-900">{assignment?.surveyName}</span>?
      </p>
    </Modal>
  )
}
