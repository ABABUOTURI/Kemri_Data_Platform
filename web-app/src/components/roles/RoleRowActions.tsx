'use client'

import * as React from 'react'
import { MoreVertical } from 'lucide-react'

const PERMISSIONS = [
  'Create Survey',
  'Delete Survey',
  'Edit Survey',
  'Export Data',
  'Manage Users',
  'Collect Data',
  'Perform Surveys',
] as const

export type Permission = (typeof PERMISSIONS)[number]

type RoleRowActionsProps = {
  permissions: Permission[]
  onToggle: (permission: Permission) => void
}

export function RoleRowActions({ permissions, onToggle }: RoleRowActionsProps) {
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

  const handleToggle = (permission: Permission) => {
    onToggle(permission)
  }

  return (
    <div ref={menuRef} className="relative flex items-center justify-end">
      <button
        type="button"
        className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition hover:border-slate-300 hover:text-slate-700"
        aria-label="Open role actions"
        onClick={() => setOpen((prev) => !prev)}
      >
        <MoreVertical className="h-4 w-4" />
      </button>
      {open && (
        <div className="absolute right-0 top-10 z-20 w-52 rounded-xl border border-slate-200 bg-white p-2 text-sm shadow-lg">
          {PERMISSIONS.map((permission) => {
            const isActive = permissions.includes(permission)
            return (
              <button
                key={permission}
                type="button"
                className={`flex w-full items-center justify-between rounded-lg px-2 py-2 text-left transition ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
                onClick={() => handleToggle(permission)}
              >
                <span>{permission}</span>
                <span
                  className={`text-xs ${
                    isActive ? 'text-primary' : 'text-slate-400'
                  }`}
                >
                  {isActive ? 'On' : 'Off'}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
