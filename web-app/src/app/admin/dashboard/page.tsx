'use client'

import { useState } from 'react'
import { DepartmentActivityCard } from '@/components/dashboard/DepartmentActivityCard'
import { ResponsesCard } from '@/components/dashboard/ResponsesCard'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { StatsCards } from '@/components/dashboard/StatsCards'
import { SystemAlertsCard } from '@/components/dashboard/SystemAlertsCard'
import { Topbar } from '@/components/dashboard/Topbar'
import { UpcomingEvents } from '@/components/dashboard/UpcomingEvents'

export default function AdminDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 bg-slate-900/30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-slate-50">
        <Topbar
          userName="John Doe"
          pageTitle="Dashboard"
          notifications={3}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto bg-slate-50 p-6">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start">
            <div className="space-y-4">
              <StatsCards />
              <SystemAlertsCard />
              <UpcomingEvents />
            </div>
            <div className="space-y-4">
              <DepartmentActivityCard />
              <ResponsesCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
