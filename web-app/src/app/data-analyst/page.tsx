'use client'

import {
  ClipboardList,
  Database,
  Users,
  Building2,
  FileText,
  BarChart3,
} from 'lucide-react'
import { KpiCard } from '@/components/data-analyst/KpiCard'
import { ResponseTrendsChart } from '@/components/data-analyst/charts/ResponseTrendsChart'
import { DepartmentComparisonChart } from '@/components/data-analyst/charts/DepartmentComparisonChart'
import { CompletionFunnel } from '@/components/data-analyst/charts/CompletionFunnel'
import { SubmissionPatternsChart } from '@/components/data-analyst/charts/SubmissionPatternsChart'
import { TopPerformingStaffChart } from '@/components/data-analyst/charts/TopPerformingStaffChart'
import { PerformanceDistributionChart } from '@/components/data-analyst/charts/PerformanceDistributionChart'
import { DataQualityCard } from '@/components/data-analyst/charts/DataQualityCard'
import { MapView } from '@/components/data-analyst/MapView'
import { RecentActivity } from '@/components/data-analyst/RecentActivity'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export default function DataAnalystDashboardPage() {
  const router = useRouter()
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard title="Datasets Available" value="142" icon={<Database className="h-5 w-5" />} trend="+12% this week" />
        <KpiCard title="Datasets Analyzed" value="87" icon={<ClipboardList className="h-5 w-5" />} trend="+8% this week" />
        <KpiCard title="Active Staffs" value="58" icon={<Users className="h-5 w-5" />} />
        <KpiCard title="Total Departments" value="12" icon={<Building2 className="h-5 w-5" />} />
        <KpiCard title="Total Surveys" value="76" icon={<FileText className="h-5 w-5" />} />
        <KpiCard title="Total Responses" value="12,480" icon={<BarChart3 className="h-5 w-5" />} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[45%_55%]">
        <ResponseTrendsChart />
        <DepartmentComparisonChart />
      </div>

      <div className="grid gap-4 xl:grid-cols-[55%_45%]">
        <MapView lat={-1.2921} lng={36.8219} />
        <CompletionFunnel />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Staff Performance Snapshot</h2>
          <p className="text-sm text-slate-500">Top performers and distribution overview.</p>
        </div>
        <Button variant="outline" onClick={() => router.push('/data-analyst/staff-performance')}>
          View Full Performance
        </Button>
      </div>
      <div className="grid gap-4 xl:grid-cols-[45%_55%]">
        <TopPerformingStaffChart />
        <PerformanceDistributionChart />
      </div>

      <div className="grid gap-4 xl:grid-cols-[55%_45%]">
        <DataQualityCard />
        <RecentActivity />
      </div>
    </div>
  )
}
