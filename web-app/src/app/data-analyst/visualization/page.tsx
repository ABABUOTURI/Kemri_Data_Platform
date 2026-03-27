'use client'

import { useEffect, useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { BarChart3, LineChart, PieChart, Flame, TrendingUp, Trash2 } from 'lucide-react'

type SavedVisualization = {
  id: string
  title: string
  type: 'bar' | 'line' | 'pie' | 'heatmap' | 'trend'
  config?: Record<string, any>
  filters?: Record<string, any>
}

const typeIcon = {
  bar: <BarChart3 className="h-4 w-4" />,
  line: <LineChart className="h-4 w-4" />,
  pie: <PieChart className="h-4 w-4" />,
  heatmap: <Flame className="h-4 w-4" />,
  trend: <TrendingUp className="h-4 w-4" />,
}

export default function VisualizationPage() {
  const [saved, setSaved] = useState<SavedVisualization[]>([])
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('All Departments')
  const [survey, setSurvey] = useState('All Surveys')
  const [location, setLocation] = useState('All Locations')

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

  const filtered = useMemo(() => {
    let data = saved
    if (search.trim()) {
      const query = search.trim().toLowerCase()
      data = data.filter((item) => item.title.toLowerCase().includes(query))
    }
    if (department !== 'All Departments') {
      data = data.filter((item) => item.filters?.department === department)
    }
    if (survey !== 'All Surveys') {
      data = data.filter((item) => item.filters?.survey === survey)
    }
    if (location !== 'All Locations') {
      data = data.filter((item) => item.filters?.location === location)
    }
    return data
  }, [saved, search, department, survey, location])

  const handleDelete = (id: string) => {
    const next = saved.filter((item) => item.id !== id)
    setSaved(next)
    if (typeof window !== 'undefined') {
      localStorage.setItem('kemri-visualizations', JSON.stringify(next))
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Visualizations</h1>
          <p className="text-sm text-slate-500">Browse and manage saved visualization views.</p>
        </div>
        <Button variant="outline">New Visualization</Button>
      </div>

      <div className="flex w-full items-center gap-2 overflow-x-auto">
        <div className="min-w-[220px]">
          <Input placeholder="Search visualizations" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none" value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option>All Departments</option>
          <option>Influenza</option>
          <option>Malaria</option>
          <option>HIV</option>
          <option>TB</option>
        </select>
        <select className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none" value={survey} onChange={(e) => setSurvey(e.target.value)}>
          <option>All Surveys</option>
          <option>Influenza Sentinel</option>
          <option>Malaria Household</option>
          <option>HIV Clinic Follow-up</option>
        </select>
        <select className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none" value={location} onChange={(e) => setLocation(e.target.value)}>
          <option>All Locations</option>
          <option>Nairobi</option>
          <option>Kisumu</option>
          <option>Nakuru</option>
          <option>Eldoret</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
          No visualizations saved yet.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <Card key={item.id} className="rounded-xl border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  {typeIcon[item.type]}
                  {item.title}
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-xs text-slate-500">Type: {item.type}</p>
              <div className="mt-3 h-24 rounded-lg border border-dashed border-slate-200 bg-slate-50 text-xs text-slate-400 flex items-center justify-center">
                Preview
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                <span>Dept: {item.filters?.department ?? 'All'}</span>
                <span>Survey: {item.filters?.survey ?? 'All'}</span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
