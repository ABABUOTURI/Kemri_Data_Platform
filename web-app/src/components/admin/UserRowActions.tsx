'use client'

import * as React from 'react'
import { KeyRound, MoreVertical, Pencil, UserCheck, UserX } from 'lucide-react'

type UserRowActionsProps = {
  onEdit?: () => void
  onDeactivate?: () => void
  onActivate?: () => void
  onResetPassword?: () => void
}

export function UserRowActions({
  onEdit,
  onDeactivate,
  onActivate,
  onResetPassword,
}: UserRowActionsProps) {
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

  const handleAction = (action?: () => void) => {
    setOpen(false)
    action?.()
  }

  return (
    <div ref={menuRef} className="relative flex items-center justify-end">
      <button
        type="button"
        className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:text-slate-700"
        aria-label="Open row actions"
        onClick={() => setOpen((prev) => !prev)}
      >
        <MoreVertical className="h-4 w-4" />
      </button>
      {open && (
        <div className="absolute right-0 top-10 z-20 w-44 rounded-xl border border-slate-200 bg-white p-2 text-sm shadow-lg">
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            onClick={() => handleAction(onEdit)}
          >
            <Pencil className="h-4 w-4" />
            Edit
          </button>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            onClick={() => handleAction(onDeactivate)}
          >
            <UserX className="h-4 w-4" />
            Deactivate
          </button>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            onClick={() => handleAction(onActivate)}
          >
            <UserCheck className="h-4 w-4" />
            Activate
          </button>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            onClick={() => handleAction(onResetPassword)}
          >
            <KeyRound className="h-4 w-4" />
            Reset Password
          </button>
        </div>
      )}
    </div>
  )
}
