'use client'

import * as React from 'react'
import { MoreVertical } from 'lucide-react'

type SurveyRowActionsProps = {
  onEdit: () => void
  onAddQuestions: () => void
  onDelete: () => void
  onPreview: () => void
  onTogglePublish: () => void
  isPublished: boolean
}

export function SurveyRowActions({
  onEdit,
  onAddQuestions,
  onDelete,
  onPreview,
  onTogglePublish,
  isPublished,
}: SurveyRowActionsProps) {
  const [open, setOpen] = React.useState(false)
  const menuRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    if (!open) return
    const handleClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open])

  const handleAction = (action: () => void) => {
    setOpen(false)
    action()
  }

  return (
    <div ref={menuRef} className="relative flex items-center justify-end">
      <button
        type="button"
        className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:text-slate-700"
        aria-label="Open survey actions"
        onClick={() => setOpen((prev) => !prev)}
      >
        <MoreVertical className="h-4 w-4" />
      </button>
      {open && (
        <div className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-slate-200 bg-white p-2 text-sm shadow-lg">
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            onClick={() => handleAction(onEdit)}
          >
            Edit Survey
          </button>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            onClick={() => handleAction(onAddQuestions)}
          >
            Add Questions
          </button>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            onClick={() => handleAction(onPreview)}
          >
            Preview Survey
          </button>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            onClick={() => handleAction(onTogglePublish)}
          >
            {isPublished ? 'Unpublish' : 'Publish'}
          </button>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-rose-600 transition hover:bg-rose-50"
            onClick={() => handleAction(onDelete)}
          >
            Delete Survey
          </button>
        </div>
      )}
    </div>
  )
}
