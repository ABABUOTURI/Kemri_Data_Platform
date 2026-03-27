'use client'

import { useMemo, useState } from 'react'
import { RefreshCcw, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { KpiCard } from '@/components/data-analyst/KpiCard'
import { InsightFilters } from '@/components/data-analyst/insights/InsightFilters'
import { InsightCard } from '@/components/data-analyst/insights/InsightCard'
import { TrendChart } from '@/components/data-analyst/insights/TrendChart'
import { ForecastChart } from '@/components/data-analyst/insights/ForecastChart'
import { AnomalyList } from '@/components/data-analyst/insights/AnomalyList'
import { Badge } from '@/components/ui/badge'

const responses = [
  { date: 'Mar-01', value: 42 },
  { date: 'Mar-05', value: 58 },
  { date: 'Mar-10', value: 67 },
  { date: 'Mar-15', value: 62 },
  { date: 'Mar-20', value: 75 },
  { date: 'Mar-25', value: 88 },
]

const movingAverage = (values: number[]) =>
  values.map((_, index) => {
    const slice = values.slice(Math.max(0, index - 2), index + 1)
    return Math.round(slice.reduce((sum, value) => sum + value, 0) / slice.length)
  })

const forecastData = [
  { date: 'Mar-01', actual: 42, forecast: 40 },
  { date: 'Mar-05', actual: 58, forecast: 54 },
  { date: 'Mar-10', actual: 67, forecast: 62 },
  { date: 'Mar-15', actual: 62, forecast: 65 },
  { date: 'Mar-20', actual: 75, forecast: 70 },
  { date: 'Mar-25', actual: 88, forecast: 78 },
  { date: 'Mar-30', actual: 0, forecast: 86 },
  { date: 'Apr-04', actual: 0, forecast: 92 },
]

const insights = [
  {
    title: 'Response Increase Detected',
    description: 'Responses rose 18% week-over-week in Influenza surveys.',
    confidence: 91,
    chartData: [
      { label: 'W1', value: 48 },
      { label: 'W2', value: 56 },
      { label: 'W3', value: 64 },
      { label: 'W4', value: 74 },
    ],
  },
  {
    title: 'Drop in HIV Clinic Responses',
    description: 'HIV clinic follow-up submissions dropped below target threshold.',
    confidence: 78,
    chartData: [
      { label: 'W1', value: 30 },
      { label: 'W2', value: 26 },
      { label: 'W3', value: 22 },
      { label: 'W4', value: 18 },
    ],
  },
  {
    title: 'Regional Uptick in Nairobi',
    description: 'Nairobi responses show a consistent upward trend in March.',
    confidence: 83,
    chartData: [
      { label: 'W1', value: 20 },
      { label: 'W2', value: 28 },
      { label: 'W3', value: 35 },
      { label: 'W4', value: 40 },
    ],
  },
]

const anomalies = [
  {
    title: 'Sudden Spike Detected',
    description: 'Influenza submissions spiked 2.3x above the 7-day average.',
    severity: 'high',
  },
  {
    title: 'Sudden Drop Detected',
    description: 'TB case review submissions dropped sharply on March 18.',
    severity: 'medium',
  },
  {
    title: 'Stable Trend',
    description: 'HIV survey submissions remained within expected variance.',
    severity: 'low',
  },
]

export default function InsightsPage() {
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [department, setDepartment] = useState('All Departments')
  const [survey, setSurvey] = useState('All Surveys')
  const [location, setLocation] = useState('All Locations')
  const [loading, setLoading] = useState(false)

  const trendData = useMemo(() => {
    const values = responses.map((item) => item.value)
    const avg = movingAverage(values)
    return responses.map((item, index) => ({
      date: item.date,
      responses: item.value,
      movingAvg: avg[index],
    }))
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Insights & Predictions</h1>
          <p className="text-sm text-slate-500">
            AI-powered insights, trends, and forecasts from your data
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => {
              setLoading(true)
              setTimeout(() => setLoading(false), 600)
            }}
          >
            <RefreshCcw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button>
            <Sparkles className="mr-2 h-4 w-4" />
            Generate Insights
          </Button>
        </div>
      </div>

      <InsightFilters
        fromDate={fromDate}
        toDate={toDate}
        department={department}
        survey={survey}
        location={location}
        onFromDateChange={setFromDate}
        onToDateChange={setToDate}
        onDepartmentChange={setDepartment}
        onSurveyChange={setSurvey}
        onLocationChange={setLocation}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <KpiCard title="Total Insights Generated" value="42" icon={<Sparkles className="h-5 w-5" />} />
        <KpiCard title="Active Trends" value="12" icon={<Sparkles className="h-5 w-5" />} />
        <KpiCard title="Predictions Generated" value="18" icon={<Sparkles className="h-5 w-5" />} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {insights.map((insight) => (
          <InsightCard
            key={insight.title}
            title={insight.title}
            description={insight.description}
            confidence={insight.confidence}
            chartData={insight.chartData}
          />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[65%_35%]">
        <TrendChart data={trendData} />
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-900">Trend Summary</p>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
              <span>Increasing Trends</span>
              <Badge variant="success">6</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
              <span>Decreasing Trends</span>
              <Badge variant="warning">3</Badge>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
              <span>Stable Trends</span>
              <Badge variant="info">5</Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[65%_35%]">
        <ForecastChart data={forecastData} />
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-900">Prediction Summary</p>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>Expected Responses</span>
              <span className="font-semibold text-slate-900">92</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Growth Rate</span>
              <span className="font-semibold text-emerald-600">+12%</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Confidence</span>
              <span className="font-semibold text-slate-900">84%</span>
            </div>
          </div>
        </div>
      </div>

      <AnomalyList anomalies={anomalies} />
    </div>
  )
}
