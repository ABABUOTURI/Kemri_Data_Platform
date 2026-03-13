import { StatsCard, DashboardCard } from '@/components/dashboard/DashboardCards'
import { BarChartCard } from '@/components/charts/SimpleCharts'

export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-4">
        <StatsCard label="Total Surveys" value={128} subtitle="Across all departments" />
        <StatsCard label="Responses (24h)" value={342} subtitle="Latest field submissions" />
        <StatsCard label="Active Field Staff" value={57} subtitle="Online in last hour" />
        <StatsCard label="Pending Assignments" value={23} subtitle="Need supervisor review" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <DashboardCard title="Responses by Department">
          <BarChartCard />
        </DashboardCard>
        <DashboardCard title="Recent Activity">
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Field staff submitted 12 malaria case follow-up surveys.</li>
            <li>Supervisor approved 3 new TB survey templates.</li>
            <li>Analyst created an HIV viral load trend dashboard.</li>
          </ul>
        </DashboardCard>
      </div>
    </div>
  )
}

