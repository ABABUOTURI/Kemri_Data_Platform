'use client'

import { useEffect, useState } from 'react'
import { RefreshCcw } from 'lucide-react'
import { SupervisorSidebar } from '@/components/supervisor/SupervisorSidebar'
import { SupervisorTopbar } from '@/components/supervisor/SupervisorTopbar'
import { SupervisorStatsCards } from '@/components/supervisor/SupervisorStatsCards'
import { StaffPerformanceChart } from '@/components/supervisor/StaffPerformanceChart'
import { DailySubmissionChart } from '@/components/supervisor/DailySubmissionChart'
import { CompletionRateCard } from '@/components/supervisor/CompletionRateCard'
import { ReviewChart } from '@/components/supervisor/ReviewChart'
import { FieldStaffActivity } from '@/components/supervisor/FieldStaffActivity'
import { DepartmentResponseTrend } from '@/components/supervisor/DepartmentResponseTrend'

const stats = {
  total_surveys: 12,
  active_surveys: 5,
  total_responses: 820,
  staff_online: 6,
}

const staffPerformance = [
  { staff: 'John', responses: 45 },
  { staff: 'Mary', responses: 38 },
  { staff: 'David', responses: 30 },
]

const dailySubmissions = [
  { day: 'Mon', responses: 25 },
  { day: 'Tue', responses: 30 },
  { day: 'Wed', responses: 40 },
  { day: 'Thu', responses: 28 },
  { day: 'Fri', responses: 35 },
]

const reviewData = [
  { name: 'Pending Reviews', value: 18 },
  { name: 'Completed Reviews', value: 52 },
  { name: 'Rejected Reviews', value: 6 },
]

const activityFeed = [
  { message: 'John submitted 5 responses', time: '10 mins ago' },
  { message: 'Mary synced offline responses', time: '35 mins ago' },
  { message: 'David logged in', time: '1 hour ago' },
]

const responseTrend = [
  { name: 'Week 1', value: 120 },
  { name: 'Week 2', value: 180 },
  { name: 'Week 3', value: 240 },
  { name: 'Week 4', value: 190 },
]

export default function SupervisorDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <SupervisorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 bg-slate-900/30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-slate-50">
        <SupervisorTopbar
          userName="John Doe"
          department="Epidemiology"
          notifications={2}
          notificationsList={[
            { title: 'Daily submissions updated.', time: '20 mins ago' },
            { title: 'New survey assigned.', time: 'Yesterday' },
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Supervisor Dashboard
              </h1>
              <p className="text-sm text-slate-500">
                Monitor department surveys, field staff activity, and response progress.
              </p>
            </div>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300"
              aria-label="Refresh dashboard"
              onClick={() => setLoading(true)}
            >
              <RefreshCcw className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-6">
            <SupervisorStatsCards
              totalSurveys={stats.total_surveys}
              activeSurveys={stats.active_surveys}
              totalResponses={stats.total_responses}
              staffOnline={stats.staff_online}
              loading={loading}
            />

            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)]">
              <StaffPerformanceChart data={staffPerformance} loading={loading} />
              <DailySubmissionChart data={dailySubmissions} loading={loading} />
              <div className="grid gap-4">
                <CompletionRateCard rate={70} loading={loading} />
                <ReviewChart data={reviewData} loading={loading} />
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-[minmax(0,45%)_minmax(0,55%)]">
              <FieldStaffActivity items={activityFeed} loading={loading} />
              <DepartmentResponseTrend data={responseTrend} loading={loading} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
