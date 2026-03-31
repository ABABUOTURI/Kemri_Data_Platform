'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  BarChart3,
  Database,
  Settings,
  Sparkles,
  LayoutDashboard,
  Brush,
  LineChart,
  Wand2,
  LogOut,
} from 'lucide-react'
import { clearSession } from '@/lib/auth/session'
import { supabaseClient } from '@/lib/supabase/client'

const navItems = [
  { label: 'Dashboard', href: '/data-analyst/dashboard', icon: LayoutDashboard },
  { label: 'Data Explorer', href: '/data-analyst/explorer', icon: Database },
  { label: 'Data Cleaning', href: '/data-analyst/cleaning', icon: Brush },
  { label: 'Visualization', href: '/data-analyst/visualization', icon: BarChart3 },
  { label: 'Visualization Builder', href: '/data-analyst/visualization/builder', icon: Wand2 },
  { label: 'Insights & Predictions', href: '/data-analyst/insights', icon: Sparkles },
  { label: 'Settings', href: '/data-analyst/settings', icon: Settings },
] as const

export function DataAnalystSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    try {
      await supabaseClient?.auth.signOut()
    } finally {
      clearSession()
      router.replace('/auth/login')
      router.refresh()
    }
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-slate-200 bg-slate-100/95 shadow-sm">
      <div className="px-6 pt-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1 shadow-sm">
            <Image src="/kemri-logo.webp" alt="KEMRI Logo" width={32} height={32} />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">KEMRI DATA PLATFORM</p>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Data Analyst Panel
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex-1 px-4">
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.label}
                href={item.href}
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

      <div className="px-4 pb-6">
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
          <p className="mt-4 text-xs text-slate-400">(c) 2026 KEMRI Data Platform</p>
        </div>
      </div>
    </aside>
  )
}
