'use client'

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Bell, Menu } from 'lucide-react'
import { clearSession, readSession } from '@/lib/auth/session'
import { supabaseClient } from '@/lib/supabase/client'
import { useAuth } from '@/hooks/useAuth'

type TopbarProps = {
  userName?: string
  notifications: number
  notificationsList?: { title: string; time: string }[]
  onMenuClick: () => void
}

const getGreeting = () => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good Morning'
  if (hour < 18) return 'Good Afternoon'
  return 'Good Evening'
}

const getInitials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')

export function Topbar({ userName, notifications, notificationsList = [], onMenuClick }: TopbarProps) {
  const router = useRouter()
  const { user } = useAuth()
  const greeting = getGreeting()
  const sessionName = readSession()?.displayName
  const sessionWorkId = readSession()?.workId
  const displayName = userName || user?.name || sessionName || 'User'
  const workId = sessionWorkId || user?.id
  const initials = getInitials(displayName)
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
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/85 px-3 py-2 backdrop-blur sm:px-6 sm:py-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-xl border border-slate-200 bg-white p-2 text-slate-600 md:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <p className="text-sm font-semibold text-slate-600 sm:text-base lg:text-lg lg:font-bold">
            {greeting}, {displayName}
          </p>
          {workId ? (
            <p className="text-xs text-slate-500 sm:text-sm">Work ID: {workId}</p>
          ) : null}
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
        <div ref={profileRef} className="relative">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white sm:h-10 sm:w-10 sm:text-sm"
            aria-label="Open profile menu"
            onClick={() => setProfileOpen((prev) => !prev)}
          >
            {initials}
          </button>
          {profileOpen && (
            <div className="absolute right-0 mt-3 w-48 rounded-2xl border border-slate-200 bg-white p-2 text-sm shadow-lg">
              <Link
                href="/admin/profile"
                className="block rounded-lg px-3 py-2 text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                onClick={() => setProfileOpen(false)}
              >
                Profile
              </Link>
              <Link
                href="/admin/settings"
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
    </header>
  )
}
