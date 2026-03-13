import { DashboardCard } from '@/components/dashboard/DashboardCards'
import { LineChartCard, PieChartCard } from '@/components/charts/SimpleCharts'

export default function AnalyticsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <DashboardCard title="Trends over time">
          <LineChartCard />
        </DashboardCard>
        <DashboardCard title="Department distribution">
          <PieChartCard />
        </DashboardCard>
      </div>
    </div>
  )
}

