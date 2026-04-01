'use client'

import * as React from 'react'
import Link from 'next/link'
import { Bell, Menu } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { readSession } from '@/lib/auth/session'

type SupervisorTopbarProps = {
  department: string
  notifications: number
  notificationsList?: { title: string; time: string }[]
  onMenuClick: () => void
}

export function SupervisorTopbar({
  department,
  notifications,
  notificationsList = [],
  onMenuClick,
}: SupervisorTopbarProps) {
  const { user } = useAuth()
  const session = readSession()
  const displayName = user?.name || session?.displayName || 'User'
  const workId = session?.workId || user?.id
  const [open, setOpen] = React.useState(false)
  const panelRef = React.useRef<HTMLDivElement | null>(null)

  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 18) return 'Good Afternoon'
    return 'Good Evening'
  }

  const timestamp = new Date().toLocaleString('en-US', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })

  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

  React.useEffect(() => {
    if (!open) return
    const handleClick = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open])

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/85 px-3 py-2 backdrop-blur sm:px-6 sm:py-4">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 md:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <p className="text-sm font-semibold text-slate-700 sm:text-base lg:text-lg lg:font-bold">
            {greeting()}, {displayName.split(' ')[0]}
          </p>
          <p className="text-xs text-slate-500 sm:text-sm">{timestamp}</p>
          {workId ? <p className="text-xs text-slate-500 sm:text-sm">Work ID: {workId}</p> : null}
          <p className="text-xs font-medium text-slate-500 sm:text-sm">
            Department: <span className="font-semibold text-slate-700">{department}</span>
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 sm:gap-4">
        <div ref={panelRef} className="relative">
          <button
            type="button"
            className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600"
            aria-label="Notifications"
            onClick={() => setOpen((prev) => !prev)}
          >
            <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
            {notifications > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white">
                {notifications}
              </span>
            )}
          </button>
          {open && (
            <div className="absolute right-0 mt-3 w-72 rounded-2xl border border-slate-200 bg-white p-4 text-sm shadow-lg">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">Notifications</p>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                  {notifications} new
                </span>
              </div>
              <div className="mt-3 space-y-2">
                {notificationsList.length === 0 ? (
                  <p className="text-sm text-slate-500">No notifications available.</p>
                ) : (
                  notificationsList.map((item, index) => (
                    <div
                      key={`${item.title}-${index}`}
                      className="rounded-xl border border-slate-200 p-3"
                    >
                      <p className="text-sm font-medium text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500">{item.time}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
        <Link
          href="/admin/profile"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white sm:h-10 sm:w-10 sm:text-sm"
        >
          {initials}
        </Link>
      </div>
    </header>
  )
}
