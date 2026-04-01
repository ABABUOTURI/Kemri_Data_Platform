'use client'

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Bell } from 'lucide-react'
import { clearSession } from '@/lib/auth/session'
import { supabaseClient } from '@/lib/supabase/client'
import { useAuth } from '@/hooks/useAuth'
import { readSession } from '@/lib/auth/session'

type DataAnalystTopbarProps = {
  notifications: number
  notificationsList?: { title: string; time: string }[]
}

const getGreeting = (date: Date) => {
  const hour = date.getHours()
  if (hour < 12) return 'Good Morning'
  if (hour < 18) return 'Good Afternoon'
  return 'Good Evening'
}

export function DataAnalystTopbar({
  notifications,
  notificationsList = [],
}: DataAnalystTopbarProps) {
  const router = useRouter()
  const { user } = useAuth()
  const session = readSession()
  const displayName = user?.name || session?.displayName || 'User'
  const workId = session?.workId || user?.id
  const greeting = getGreeting(new Date())
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
  const [open, setOpen] = React.useState(false)
  const panelRef = React.useRef<HTMLDivElement | null>(null)
  const [profileOpen, setProfileOpen] = React.useState(false)
  const profileRef = React.useRef<HTMLDivElement | null>(null)

  async function handleLogout() {
    try {
      await supabaseClient?.auth.signOut()
    } finally {
      clearSession()
      setProfileOpen(false)
      router.replace('/auth/login')
      router.refresh()
    }
  }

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

  React.useEffect(() => {
    if (!profileOpen) return
    const handleClick = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [profileOpen])

  return (
    <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur">
      <div>
        <p className="text-sm text-slate-500">{greeting},</p>
        <p className="text-lg font-semibold text-slate-900">{displayName}</p>
        {workId ? <p className="text-xs text-slate-500">Work ID: {workId}</p> : null}
      </div>
      <div className="flex items-center gap-3">
        <div ref={panelRef} className="relative">
          <button
            type="button"
            className="relative rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-primary/40 hover:bg-primary/10"
            aria-label="Notifications"
            onClick={() => setOpen((prev) => !prev)}
          >
            <Bell className="h-4 w-4" />
            {notifications > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-white">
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
        <div ref={profileRef} className="relative">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white"
            aria-label="Open profile menu"
            onClick={() => setProfileOpen((prev) => !prev)}
          >
            {initials}
          </button>
          {profileOpen && (
            <div className="absolute right-0 mt-3 w-48 rounded-2xl border border-slate-200 bg-white p-2 text-sm shadow-lg">
              <Link
                href="/data-analyst/profile"
                className="block rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                onClick={() => setProfileOpen(false)}
              >
                Profile
              </Link>
              <Link
                href="/data-analyst/settings"
                className="block rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                onClick={() => setProfileOpen(false)}
              >
                Settings
              </Link>
              <button
                type="button"
                className="w-full rounded-lg px-3 py-2 text-left text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
