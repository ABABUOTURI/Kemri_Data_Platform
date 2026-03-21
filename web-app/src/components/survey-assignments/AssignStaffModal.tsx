'use client'

import { useEffect, useMemo, useState } from 'react'
import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import type { Assignment } from '@/components/survey-assignments/AssignmentsTable'

type AssignStaffModalProps = {
  open: boolean
  onClose: () => void
  onSubmit: (assignment: Assignment) => void
  surveys: string[]
  departments: string[]
  staffDirectory: Record<string, { name: string; department: string }>
  editing?: Assignment | null
}

export function AssignStaffModal({
  open,
  onClose,
  onSubmit,
  surveys,
  departments,
  staffDirectory,
  editing,
}: AssignStaffModalProps) {
  const [surveyName, setSurveyName] = useState('')
  const [workId, setWorkId] = useState('')
  const [staffName, setStaffName] = useState('')
  const [department, setDepartment] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (editing) {
      setSurveyName(editing.surveyName)
      setWorkId(editing.workId ?? '')
      setStaffName(editing.assignedTo)
      setDepartment(editing.department)
      setStartDate(editing.startDate)
      setEndDate(editing.endDate)
    } else {
      setSurveyName('')
      setWorkId('')
      setStaffName('')
      setDepartment('')
      setStartDate('')
      setEndDate('')
    }
    setError('')
  }, [editing, open])

  useEffect(() => {
    if (!workId) {
      setStaffName('')
      return
    }
    const record = staffDirectory[workId]
    if (record) {
      setStaffName(record.name)
      setDepartment(record.department)
    } else {
      setStaffName('Unknown Staff')
      setDepartment('')
    }
  }, [workId, staffDirectory])

  const handleSubmit = () => {
    if (!surveyName || !workId || !startDate || !endDate) {
      setError('All fields are required.')
      return
    }
    if (new Date(endDate) <= new Date(startDate)) {
      setError('End date must be after start date.')
      return
    }
    setSubmitting(true)
    const payload: Assignment = {
      id: editing?.id ?? crypto.randomUUID(),
      surveyName,
      department: department || departments[0] || 'Unknown',
      assignedToType: 'staff',
      assignedTo: staffName || 'Unknown Staff',
      workId,
      startDate,
      endDate,
      status: 'upcoming',
    }
    setTimeout(() => {
      onSubmit(payload)
      setSubmitting(false)
    }, 600)
  }

  const footer = useMemo(
    () => (
      <>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} disabled={submitting}>
          {submitting ? 'Assigning...' : 'Assign'}
        </Button>
      </>
    ),
    [onClose, handleSubmit, submitting]
  )

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editing ? 'Edit Staff Assignment' : 'Assign Survey to Staff'}
      description="Assign a survey to a field staff member with start and end dates."
      footer={footer}
    >
      <div className="space-y-4">
        <label className="space-y-2 text-sm text-slate-600">
          Select Survey
          <select
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
            value={surveyName}
            onChange={(event) => setSurveyName(event.target.value)}
          >
            <option value="">Select survey</option>
            {surveys.map((survey) => (
              <option key={survey} value={survey}>
                {survey}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Work ID
          <Input value={workId} onChange={(event) => setWorkId(event.target.value)} />
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Staff Name
          <Input value={staffName} readOnly />
        </label>
        <label className="space-y-2 text-sm text-slate-600">
          Department
          <Input value={department} readOnly />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-600">
            Start Date
            <Input type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} />
          </label>
          <label className="space-y-2 text-sm text-slate-600">
            End Date
            <Input type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} />
          </label>
        </div>
        {error && <p className="text-xs text-rose-500">{error}</p>}
      </div>
    </Modal>
  )
}
