'use client'

import { Input } from '@/components/ui/input'

type DataFiltersProps = {
  search: string
  fromDate: string
  toDate: string
  survey: string
  department: string
  location: string
  onSearchChange: (value: string) => void
  onFromDateChange: (value: string) => void
  onToDateChange: (value: string) => void
  onSurveyChange: (value: string) => void
  onDepartmentChange: (value: string) => void
  onLocationChange: (value: string) => void
}

export function DataFilters({
  search,
  fromDate,
  toDate,
  survey,
  department,
  location,
  onSearchChange,
  onFromDateChange,
  onToDateChange,
  onSurveyChange,
  onDepartmentChange,
  onLocationChange,
}: DataFiltersProps) {
  return (
    <div className="flex w-full items-center gap-2 overflow-x-auto">
      <div className="min-w-[240px]">
        <Input
          placeholder="Search responses"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
      <Input type="date" value={fromDate} onChange={(event) => onFromDateChange(event.target.value)} />
      <Input type="date" value={toDate} onChange={(event) => onToDateChange(event.target.value)} />
      <select
        className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
        value={survey}
        onChange={(event) => onSurveyChange(event.target.value)}
      >
        <option>All Surveys</option>
        <option>Influenza Sentinel</option>
        <option>Malaria Household</option>
        <option>HIV Clinic Follow-up</option>
      </select>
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
        value={location}
        onChange={(event) => onLocationChange(event.target.value)}
      >
        <option>All Locations</option>
        <option>Nairobi</option>
        <option>Kisumu</option>
        <option>Nakuru</option>
        <option>Eldoret</option>
      </select>
    </div>
  )
}
