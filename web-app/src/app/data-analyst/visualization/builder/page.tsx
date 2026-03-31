'use client'

import { useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { ChartSelector, type ChartType } from '@/components/data-analyst/visualization-builder/ChartSelector'
import { ChartCanvas } from '@/components/data-analyst/visualization-builder/ChartCanvas'
import { ConfigPanel } from '@/components/data-analyst/visualization-builder/ConfigPanel'
import { SavedVisualizations } from '@/components/data-analyst/visualization-builder/SavedVisualizations'
import { emitAlert } from '@/lib/alerts'

const dataset = [
  { department: 'Influenza', survey: 'Influenza Sentinel', location: 'Nairobi', date: '2026-03-01', responses: 32, score: 4.1 },
  { department: 'Malaria', survey: 'Malaria Household', location: 'Kisumu', date: '2026-03-02', responses: 26, score: 3.6 },
  { department: 'HIV', survey: 'HIV Clinic Follow-up', location: 'Nakuru', date: '2026-03-03', responses: 18, score: 3.2 },
  { department: 'TB', survey: 'TB Case Review', location: 'Eldoret', date: '2026-03-04', responses: 14, score: 2.8 },
  { department: 'Influenza', survey: 'Influenza Vaccination Audit', location: 'Nairobi', date: '2026-03-05', responses: 40, score: 4.4 },
]

export default function VisualizationBuilderPage() {
  const [chartType, setChartType] = useState<ChartType | null>(null)
  const [datasetName, setDatasetName] = useState('Survey Responses')
  const [filters, setFilters] = useState({ date: '', department: 'All', survey: 'All', location: 'All' })
  const [config, setConfig] = useState({
    title: 'Untitled Chart',
    description: '',
    xAxis: 'department',
    yAxis: 'responses',
    groupBy: 'department',
    aggregation: 'count',
    color: '#2563eb',
    showLegend: true,
    showLabels: false,
    sorting: 'none',
  })

  const [saved, setSaved] = useState<any[]>([])

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('kemri-visualizations') : null
    if (stored) {
      try {
        setSaved(JSON.parse(stored))
      } catch {
        setSaved([])
      }
    }
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('kemri-visualizations', JSON.stringify(saved))
    }
  }, [saved])

  const filteredData = useMemo(() => {
    return dataset.filter((row) => {
      if (filters.department !== 'All' && row.department !== filters.department) return false
      if (filters.survey !== 'All' && row.survey !== filters.survey) return false
      if (filters.location !== 'All' && row.location !== filters.location) return false
      if (filters.date && row.date !== filters.date) return false
      return true
    })
  }, [filters])

  const handleSave = () => {
    setSaved((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: config.title,
        type: chartType ?? 'bar',
        config,
        filters,
      },
    ])
    emitAlert({
      type: 'success',
      variant: 'expanded',
      title: 'Visualization saved',
      message: `${config.title || 'Untitled chart'} has been saved.`,
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Visualization Builder</h1>
          <p className="text-sm text-slate-500">Create charts and analyze survey data visually</p>
        </div>
        <div className="flex items-center gap-2">
          <Button onClick={handleSave}>Save Visualization</Button>
          <Button variant="outline" onClick={() => setChartType(null)}>Reset</Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <select className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none" value={datasetName} onChange={(e) => setDatasetName(e.target.value)}>
            <option>Survey Responses</option>
            <option>Household Visits</option>
            <option>Facility Audits</option>
          </select>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input type="date" className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none" value={filters.date} onChange={(e) => setFilters({ ...filters, date: e.target.value })} />
          <select className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none" value={filters.department} onChange={(e) => setFilters({ ...filters, department: e.target.value })}>
            <option>All</option>
            <option>Influenza</option>
            <option>Malaria</option>
            <option>HIV</option>
            <option>TB</option>
          </select>
          <select className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none" value={filters.survey} onChange={(e) => setFilters({ ...filters, survey: e.target.value })}>
            <option>All</option>
            <option>Influenza Sentinel</option>
            <option>Malaria Household</option>
            <option>HIV Clinic Follow-up</option>
          </select>
          <select className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none" value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })}>
            <option>All</option>
            <option>Nairobi</option>
            <option>Kisumu</option>
            <option>Nakuru</option>
            <option>Eldoret</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[20%_55%_25%]">
        <ChartSelector selected={chartType} onSelect={setChartType} />
        <ChartCanvas
          chartType={chartType}
          data={filteredData}
          xKey={config.xAxis}
          yKey={config.yAxis}
          color={config.color}
          showLegend={config.showLegend}
          showLabels={config.showLabels}
        />
        <ConfigPanel
          title={config.title}
          description={config.description}
          xAxis={config.xAxis}
          yAxis={config.yAxis}
          groupBy={config.groupBy}
          aggregation={config.aggregation}
          color={config.color}
          showLegend={config.showLegend}
          showLabels={config.showLabels}
          sorting={config.sorting}
          onChange={(key, value) => setConfig((prev) => ({ ...prev, [key]: value }))}
        />
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">Saved Visualizations</h2>
        <SavedVisualizations
          items={saved}
          onEdit={(id) => console.log('Edit', id)}
          onDelete={(id) => {
            setSaved((prev) => prev.filter((item) => item.id !== id))
            emitAlert({
              type: 'info',
              title: 'Visualization removed',
              message: 'The visualization has been deleted.',
            })
          }}
        />
      </div>
    </div>
  )
}
