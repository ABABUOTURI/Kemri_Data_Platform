'use client'

import { Input } from '@/components/ui/input'

type InsightFiltersProps = {
  fromDate: string
  toDate: string
  department: string
  survey: string
  location: string
  onFromDateChange: (value: string) => void
  onToDateChange: (value: string) => void
  onDepartmentChange: (value: string) => void
  onSurveyChange: (value: string) => void
  onLocationChange: (value: string) => void
}

export function InsightFilters({
  fromDate,
  toDate,
  department,
  survey,
  location,
  onFromDateChange,
  onToDateChange,
  onDepartmentChange,
  onSurveyChange,
  onLocationChange,
}: InsightFiltersProps) {
  return (
    <div className="flex w-full items-center gap-2 overflow-x-auto">
      <Input type="date" value={fromDate} onChange={(event) => onFromDateChange(event.target.value)} />
      <Input type="date" value={toDate} onChange={(event) => onToDateChange(event.target.value)} />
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
