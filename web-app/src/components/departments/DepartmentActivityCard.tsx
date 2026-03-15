import { Card } from '@/components/ui/card'
import { ChevronDown, User } from 'lucide-react'

export type DepartmentActivity = {
  name: string
  progress: number
  staffCount: number
}

type DepartmentActivityCardProps = {
  departments: DepartmentActivity[]
}

export function DepartmentActivityCard({ departments }: DepartmentActivityCardProps) {
  const isScrollable = departments.length > 4

  return (
    <Card className="rounded-xl border-slate-200 bg-white/90 p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900">Department Activity</p>
          <p className="text-xs text-slate-500">Survey completion by department</p>
        </div>
      </div>
      <div
        className={`space-y-3 ${
          isScrollable ? 'max-h-64 overflow-y-auto pr-2 no-scrollbar' : ''
        }`}
      >
        {departments.map((dept) => (
          <div key={dept.name} className="grid grid-cols-[1fr_2fr_auto] items-center gap-3">
            <span className="text-sm font-medium text-slate-700">{dept.name}</span>
            <div className="h-2 w-full rounded-full bg-slate-100">
              <div
                className="h-2 rounded-full bg-primary transition-all"
                style={{ width: `${dept.progress}%` }}
              />
            </div>
            <span className="flex items-center gap-1 text-sm text-slate-500">
              {dept.staffCount}
              <User className="h-4 w-4" />
            </span>
          </div>
        ))}
      </div>
      {isScrollable && (
        <button
          type="button"
          className="mt-4 ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-600 shadow-sm"
          aria-label="More departments"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      )}
    </Card>
  )
}
