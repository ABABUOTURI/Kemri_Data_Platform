"use client"

import { ArrowUpDown } from "lucide-react"

type LogsFiltersProps = {
  departments: string[]
  selectedDepartment: string
  sortBy: "date" | "recent" | "az"
  onDepartmentChange: (value: string) => void
  onSortChange: (value: "date" | "recent" | "az") => void
}

const inputClasses =
  "h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"

export function LogsFilters({
  departments,
  selectedDepartment,
  sortBy,
  onDepartmentChange,
  onSortChange,
}: LogsFiltersProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
      <label className="space-y-2 text-sm text-slate-600 sm:w-56">
        Department
        <select
          className={inputClasses}
          value={selectedDepartment}
          onChange={(event) => onDepartmentChange(event.target.value)}
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </label>
      <label className="space-y-2 text-sm text-slate-600 sm:w-48">
        Sort By
        <div className="relative">
          <ArrowUpDown className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <select
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value as "date" | "recent" | "az")}
          >
            <option value="date">Date</option>
            <option value="recent">Recently Added</option>
            <option value="az">A-Z</option>
          </select>
        </div>
      </label>
    </div>
  )
}
