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
          notifications={3}
          notificationsList={[
            { title: 'Weekly reports are ready for review.', time: '10 mins ago' },
            { title: 'New department user added to Malaria.', time: '1 hour ago' },
            { title: 'System maintenance scheduled for Friday.', time: 'Yesterday' },
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto overflow-x-hidden bg-slate-50 p-4 sm:p-6">
          <div className="mb-4">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Dashboard</h1>
            <p className="text-sm text-slate-500">Overview of activity across the platform.</p>
          </div>
          <div className="grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start sm:gap-4">
            <div className="min-w-0 space-y-3 sm:space-y-4">
              <StatsCards />
              <SystemAlertsCard />
              <UpcomingEvents />
            </div>
            <div className="min-w-0 space-y-3 sm:space-y-4">
              <DepartmentActivityCard />
              <ResponsesCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
