'use client'

import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { StaffFilters } from '@/components/data-analyst/staff-performance/StaffFilters'
import { StaffTable, type StaffRecord } from '@/components/data-analyst/staff-performance/StaffTable'
import { PerformanceScatter } from '@/components/data-analyst/staff-performance/PerformanceScatter'
import { PerformanceRanking } from '@/components/data-analyst/staff-performance/PerformanceRanking'
import { PerformanceTrend } from '@/components/data-analyst/staff-performance/PerformanceTrend'
import { ActivityHeatmap } from '@/components/data-analyst/staff-performance/ActivityHeatmap'

const staffData: StaffRecord[] = [
  { id: 's1', name: 'Grace Wambui', work_id: 'KEMRI001', department: 'Influenza', responses_submitted: 190, kpi_rating: 4.8, last_active: '2026-03-26 10:12', status: 'active' },
  { id: 's2', name: 'David Ouma', work_id: 'KEMRI002', department: 'Influenza', responses_submitted: 170, kpi_rating: 4.5, last_active: '2026-03-26 09:40', status: 'active' },
  { id: 's3', name: 'Faith Kiplagat', work_id: 'KEMRI003', department: 'Influenza', responses_submitted: 155, kpi_rating: 4.2, last_active: '2026-03-25 16:30', status: 'active' },
  { id: 's4', name: 'Brian Otieno', work_id: 'KEMRI004', department: 'Influenza', responses_submitted: 145, kpi_rating: 4.1, last_active: '2026-03-25 14:05', status: 'active' },
  { id: 's5', name: 'Esther Achieng', work_id: 'KEMRI005', department: 'Influenza', responses_submitted: 120, kpi_rating: 3.9, last_active: '2026-03-25 12:22', status: 'active' },
  { id: 's6', name: 'Kevin Musyoka', work_id: 'KEMRI006', department: 'Malaria', responses_submitted: 110, kpi_rating: 3.6, last_active: '2026-03-24 18:10', status: 'active' },
  { id: 's7', name: 'Mercy Wairimu', work_id: 'KEMRI007', department: 'Malaria', responses_submitted: 95, kpi_rating: 3.2, last_active: '2026-03-24 16:44', status: 'active' },
  { id: 's8', name: 'Peter Otieno', work_id: 'KEMRI008', department: 'TB', responses_submitted: 90, kpi_rating: 3.0, last_active: '2026-03-24 15:05', status: 'inactive' },
  { id: 's9', name: 'Aisha Njeri', work_id: 'KEMRI009', department: 'HIV', responses_submitted: 88, kpi_rating: 2.9, last_active: '2026-03-23 13:12', status: 'active' },
  { id: 's10', name: 'John Mwangi', work_id: 'KEMRI010', department: 'HIV', responses_submitted: 85, kpi_rating: 2.8, last_active: '2026-03-23 09:55', status: 'active' },
  { id: 's11', name: 'Sarah Wanjiku', work_id: 'KEMRI011', department: 'Influenza', responses_submitted: 80, kpi_rating: 3.1, last_active: '2026-03-22 17:20', status: 'active' },
  { id: 's12', name: 'Naomi Kilonzo', work_id: 'KEMRI012', department: 'Influenza', responses_submitted: 78, kpi_rating: 3.0, last_active: '2026-03-22 15:02', status: 'active' },
  { id: 's13', name: 'Michael Onyango', work_id: 'KEMRI013', department: 'Malaria', responses_submitted: 74, kpi_rating: 2.7, last_active: '2026-03-22 13:50', status: 'active' },
  { id: 's14', name: 'Brian K.', work_id: 'KEMRI014', department: 'TB', responses_submitted: 70, kpi_rating: 2.6, last_active: '2026-03-21 11:40', status: 'inactive' },
  { id: 's15', name: 'Lydia Chebet', work_id: 'KEMRI015', department: 'HIV', responses_submitted: 65, kpi_rating: 2.4, last_active: '2026-03-21 10:20', status: 'active' },
  { id: 's16', name: 'Eunice Wekesa', work_id: 'KEMRI016', department: 'Influenza', responses_submitted: 62, kpi_rating: 2.2, last_active: '2026-03-20 18:12', status: 'inactive' },
  { id: 's17', name: 'Daniel Mugo', work_id: 'KEMRI017', department: 'Malaria', responses_submitted: 58, kpi_rating: 2.0, last_active: '2026-03-20 15:50', status: 'active' },
  { id: 's18', name: 'Isaac Njeri', work_id: 'KEMRI018', department: 'TB', responses_submitted: 52, kpi_rating: 1.8, last_active: '2026-03-20 12:08', status: 'inactive' },
  { id: 's19', name: 'Patricia Aoko', work_id: 'KEMRI019', department: 'HIV', responses_submitted: 48, kpi_rating: 1.6, last_active: '2026-03-19 16:40', status: 'inactive' },
  { id: 's20', name: 'Victor Kiptoo', work_id: 'KEMRI020', department: 'Influenza', responses_submitted: 40, kpi_rating: 1.4, last_active: '2026-03-19 09:30', status: 'inactive' },
]

const performanceToRange = (rating: number) => {
  if (rating >= 4) return 'High (4-5)'
  if (rating >= 2) return 'Medium (2-3)'
  return 'Low (0-1)'
}

export default function StaffPerformancePage() {
  const [department, setDepartment] = useState('All Departments')
  const [range, setRange] = useState('Last 30 days')
  const [performance, setPerformance] = useState('All Performance')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 10

  const filtered = useMemo(() => {
    let data = staffData
    if (department !== 'All Departments') {
      data = data.filter((item) => item.department === department)
    }
    if (performance !== 'All Performance') {
      data = data.filter((item) => performanceToRange(item.kpi_rating) === performance)
    }
    if (search.trim()) {
      const query = search.trim().toLowerCase()
      data = data.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.work_id.toLowerCase().includes(query)
      )
    }
    if (range === 'Last 7 days') {
      data = data.filter((item) => new Date(item.last_active) >= new Date('2026-03-20'))
    }
    if (range === 'Last 30 days') {
      data = data.filter((item) => new Date(item.last_active) >= new Date('2026-02-25'))
    }
    return data
  }, [department, performance, search, range])

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Staff Performance</h1>
          <p className="text-sm text-slate-500">
            Deep performance analytics across all departments and time windows.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">Export</Button>
          <Button>Filter</Button>
        </div>
      </div>

      <StaffFilters
        department={department}
        performance={performance}
        range={range}
        search={search}
        onDepartmentChange={(value) => {
          setDepartment(value)
          setPage(1)
        }}
        onPerformanceChange={(value) => {
          setPerformance(value)
          setPage(1)
        }}
        onRangeChange={(value) => {
          setRange(value)
          setPage(1)
        }}
        onSearchChange={(value) => {
          setSearch(value)
          setPage(1)
        }}
      />

      <StaffTable
        data={visible}
        page={page}
        pageSize={pageSize}
        total={total}
        onPrevPage={() => setPage((prev) => Math.max(1, prev - 1))}
        onNextPage={() => setPage((prev) => Math.min(totalPages, prev + 1))}
      />

      <div className="grid gap-4 xl:grid-cols-[55%_45%]">
        <PerformanceScatter data={filtered} />
        <PerformanceRanking data={filtered} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[55%_45%]">
        <PerformanceTrend />
        <ActivityHeatmap />
      </div>
    </div>
  )
}
