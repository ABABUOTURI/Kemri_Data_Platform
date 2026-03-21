'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { DataTable } from '@/components/tables/DataTable'
import { Button } from '@/components/ui/button'
import { KPIStars } from '@/components/staff/KPIStars'
import { Badge } from '@/components/ui/badge'
import { StaffRow } from '@/components/staff/StaffRow'

export type FieldStaff = {
  id: string
  name: string
  workId: string
  department: string
  lastActive: string
  responsesSubmitted: number
  performanceRating: number
  status: 'active' | 'inactive'
}

type StaffTableProps = {
  data: FieldStaff[]
  page: number
  pageSize: number
  total: number
  onNotify: (staff: FieldStaff) => void
  onView: (staff: FieldStaff) => void
  onPrevPage: () => void
  onNextPage: () => void
}

export function StaffTable({
  data,
  page,
  pageSize,
  total,
  onNotify,
  onView,
  onPrevPage,
  onNextPage,
}: StaffTableProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <DataTable
          data={data}
          hideContainer
          className="min-w-[980px] [&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:bg-slate-50"
          rowClassName="transition hover:bg-slate-50"
          columns={[
            {
              accessorKey: 'name',
              header: 'Name',
              cell: ({ row }) => (
                <div className={row.original.status === 'inactive' ? 'text-slate-400' : ''}>
                  <p className="font-medium text-slate-800">{row.original.name}</p>
                </div>
              ),
            },
            { accessorKey: 'workId', header: 'Work ID' },
            { accessorKey: 'lastActive', header: 'Last Active' },
            { accessorKey: 'responsesSubmitted', header: 'Responses Submitted' },
            {
              header: 'Performance',
              cell: ({ row }) => <KPIStars rating={row.original.performanceRating} />,
            },
            {
              header: 'Status',
              cell: ({ row }) => (
                <Badge variant={row.original.status === 'active' ? 'success' : 'default'}>
                  {row.original.status === 'active' ? 'Active' : 'Inactive'}
                </Badge>
              ),
            },
            {
              header: 'Actions',
              cell: ({ row }) => (
                <StaffRow
                  staff={row.original}
                  onNotify={() => onNotify(row.original)}
                  onView={() => onView(row.original)}
                />
              ),
            },
          ]}
        />
      </div>
      {data.length === 0 && (
        <div className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
          No staff found.
        </div>
      )}
      {total > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-4 py-3 text-sm text-slate-500">
          <Button
            variant="ghost"
            size="sm"
            className="text-slate-500 hover:bg-primary/10 hover:text-primary"
          >
            {Math.min(total, page * pageSize - (pageSize - 1))}â€“
            {Math.min(total, page * pageSize)} of members
          </Button>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
            >
              Page {page} of {Math.max(1, Math.ceil(total / pageSize))}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
              onClick={onPrevPage}
              disabled={page === 1}
            >
              <ChevronLeft className="mr-1 h-4 w-4" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
              onClick={onNextPage}
              disabled={page >= Math.ceil(total / pageSize)}
            >
              Next
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </Card>
  )
}
