'use client'

import Link from 'next/link'
import { Bell, Menu } from 'lucide-react'

type TopbarProps = {
  userName: string
  pageTitle: string
  notifications: number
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

export function Topbar({ userName, pageTitle, notifications, onMenuClick }: TopbarProps) {
  const greeting = getGreeting()
  const initials = getInitials(userName)

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/85 px-6 py-4 backdrop-blur">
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
          <p className="text-sm font-medium text-slate-500">
            {greeting}, {userName}
          </p>
          <h1 className="text-2xl font-semibold text-slate-900">{pageTitle}</h1>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          {notifications > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-white">
              {notifications}
            </span>
          )}
        </button>
        <Link
          href="/admin/profile"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white"
        >
          {initials}
        </Link>
      </div>
    </header>
  )
}
