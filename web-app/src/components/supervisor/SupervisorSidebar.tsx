'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import type { ComponentType } from 'react'
import {
  Activity,
  CheckSquare,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Send,
  Users,
  X,
} from 'lucide-react'
import { clearSession } from '@/lib/auth/session'
import { supabaseClient } from '@/lib/supabase/client'

type NavItem = {
  label: string
  href: string
  icon: ComponentType<{ className?: string }>
}

const navItems: NavItem[] = [
  { label: 'Dashboard', href: '/supervisor/dashboard', icon: LayoutDashboard },
  { label: 'Survey Builder', href: '/supervisor/survey-builder', icon: ClipboardList },
  { label: 'Surveys Overview', href: '/supervisor/surveys', icon: ClipboardList },
  { label: 'Survey Assignments', href: '/supervisor/surveys/assignments', icon: Send },
  { label: 'Response Monitoring', href: '/supervisor/responses', icon: Activity },
  { label: 'Response Review', href: '/supervisor/responses/response-1', icon: CheckSquare },
  { label: 'Field Staff', href: '/supervisor/staff', icon: Users },
]

type SupervisorSidebarProps = {
  isOpen: boolean
  onClose: () => void
}

export function SupervisorSidebar({ isOpen, onClose }: SupervisorSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    try {
      await supabaseClient?.auth.signOut()
    } finally {
      clearSession()
      onClose()
      router.replace('/auth/login')
      router.refresh()
    }
  }

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col overflow-hidden border-r border-slate-200 bg-slate-100/95 shadow-sm transition-transform duration-200 md:static md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="flex items-start justify-between px-6 pt-6 md:hidden">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1 shadow-sm">
            <Image src="/kemri-logo.webp" alt="KEMRI Logo" width={32} height={32} />
          </div>
          <div className="text-sm font-semibold text-slate-900">
            <p>KEMRI Data Platform</p>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Supervisor Panel
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex items-center gap-3 px-6 pt-6">
        <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-white p-1 shadow-sm md:flex">
          <Image src="/kemri-logo.webp" alt="KEMRI Logo" width={32} height={32} />
        </div>
        <div className="hidden text-sm font-semibold text-slate-900 md:block">
          <p>KEMRI Data Platform</p>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Supervisor Panel
          </p>
        </div>
      </div>

      <div className="mt-6 flex-1 px-4">
        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="mt-4 px-4 pb-6">
        <div className="rounded-2xl bg-white/80 p-4 shadow-sm backdrop-blur">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300"
          >
            <span className="flex items-center gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </span>
            <span className="text-xs text-slate-400">Shift End</span>
          </button>
          <p className="mt-4 text-xs text-slate-400">© 2026 KEMRI Data Platform</p>
        </div>
      </div>
    </aside>
  )
}
