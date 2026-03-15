'use client'

import Link from 'next/link'
import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer, Legend, Tooltip } from 'recharts'

type RadialChartItem = {
  name: string
  value: number
  fill: string
}

const defaultSurveyData: RadialChartItem[] = [
  { name: 'Completed Surveys', value: 52, fill: 'var(--kemri-primary)' },
  { name: 'Pending Surveys', value: 18, fill: 'var(--kemri-light)' },
  { name: 'Active Surveys', value: 30, fill: 'var(--kemri-red)' },
]

type RadialSummaryChartProps = {
  totalLabel?: string
  totalValue?: string
  data?: RadialChartItem[]
  height?: number
  linkHref?: string
}

export function RadialSummaryChart({
  totalLabel = 'Total',
  totalValue = '15,000',
  data = defaultSurveyData,
  height = 180,
  linkHref,
}: RadialSummaryChartProps) {
  const chart = (
    <div className="w-full min-w-0 cursor-pointer" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          data={data}
          innerRadius="60%"
          outerRadius="90%"
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar dataKey="value" cornerRadius={10} background={{ fill: 'rgba(15, 23, 42, 0.06)' }} />
          <Tooltip
            contentStyle={{ borderRadius: 10, borderColor: 'rgba(226, 232, 240, 0.8)' }}
            formatter={(value: number, name: string) => [`${value}%`, name]}
          />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            wrapperStyle={{ fontSize: 11, maxWidth: '100%' }}
            formatter={(value: string) => (
              <span className="text-slate-500" style={{ whiteSpace: 'normal' }}>
                {value}
              </span>
            )}
          />
          <text x="50%" y="45%" textAnchor="middle" fill="#64748b" fontSize="12">
            {totalLabel}
          </text>
          <text x="50%" y="58%" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight={600}>
            {totalValue}
          </text>
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  )

  if (linkHref) {
    return (
      <Link href={linkHref} className="block">
        {chart}
      </Link>
    )
  }

  return chart
}

export function SurveyRadialChart() {
  return (
    <RadialSummaryChart
      totalLabel="Total"
      totalValue="15,000"
      data={defaultSurveyData}
      height={170}
      linkHref="/admin/surveys"
    />
  )
}
