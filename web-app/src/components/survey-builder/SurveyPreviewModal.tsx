'use client'

import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
type PreviewQuestion = {
  id: string | number
  label: string
}

type SurveyPreviewModalProps = {
  open: boolean
  onClose: () => void
  survey: {
    title: string
    supervisor: string
    department: string
    questions: PreviewQuestion[]
  } | null
}

export function SurveyPreviewModal({ open, onClose, survey }: SurveyPreviewModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Survey Preview"
      description="Preview survey structure (read-only)."
      footer={
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      }
    >
      {survey && (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            <p className="text-sm font-semibold text-slate-900">{survey.title}</p>
            <p>Supervisor: {survey.supervisor}</p>
            <p>Department: {survey.department}</p>
          </div>
          <div className="space-y-3">
            {survey.questions.map((question, index) => (
              <Card key={question.id} className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-700">
                  {index + 1}. {question.label || 'Untitled question'}
                </p>
              </Card>
            ))}
          </div>
        </div>
      )}
    </Modal>
  )
}
