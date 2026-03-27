'use client'

import { Input } from '@/components/ui/input'

type StaffFiltersProps = {
  department: string
  performance: string
  range: string
  search: string
  onDepartmentChange: (value: string) => void
  onPerformanceChange: (value: string) => void
  onRangeChange: (value: string) => void
  onSearchChange: (value: string) => void
}

export function StaffFilters({
  department,
  performance,
  range,
  search,
  onDepartmentChange,
  onPerformanceChange,
  onRangeChange,
  onSearchChange,
}: StaffFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
        value={department}
        onChange={(event) => onDepartmentChange(event.target.value)}
      >
        <option>All Departments</option>
        <option>Influenza</option>
        <option>Malaria</option>
        <option>HIV</option>
        <option>TB</option>
      </select>
      <select
        className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
        value={range}
        onChange={(event) => onRangeChange(event.target.value)}
      >
        <option>Last 7 days</option>
        <option>Last 30 days</option>
        <option>Last 90 days</option>
      </select>
      <select
        className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
        value={performance}
        onChange={(event) => onPerformanceChange(event.target.value)}
      >
        <option>All Performance</option>
        <option>High (4-5)</option>
        <option>Medium (2-3)</option>
        <option>Low (0-1)</option>
      </select>
      <div className="min-w-[220px]">
        <Input
          placeholder="Search name or work ID"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
    </div>
  )
}
