'use client'

import { Bell, Eye } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { KPIStars } from '@/components/staff/KPIStars'
import type { FieldStaff } from '@/components/staff/StaffTable'

type StaffRowProps = {
  staff: FieldStaff
  onNotify: () => void
  onView: () => void
}

export function StaffRow({ staff, onNotify, onView }: StaffRowProps) {
  return (
    <div className="flex items-center justify-end gap-2">
      <Badge variant={staff.status === 'active' ? 'success' : 'default'}>
        {staff.status === 'active' ? 'Active' : 'Inactive'}
      </Badge>
      <KPIStars rating={staff.performanceRating} />
      <button
        type="button"
        onClick={onNotify}
        className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-600 transition hover:border-primary/40 hover:bg-primary/10"
        aria-label="Send notification"
      >
        <Bell className="h-3.5 w-3.5" />
      </button>
      <button
        type="button"
        onClick={onView}
        className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-600 transition hover:border-primary/40 hover:bg-primary/10"
        aria-label="View details"
      >
        <Eye className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
