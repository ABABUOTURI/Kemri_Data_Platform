'use client'

import { Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { DataTable } from '@/components/tables/DataTable'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export type Assignment = {
  id: string
  surveyName: string
  department: string
  assignedToType: 'department' | 'staff'
  assignedTo: string
  workId?: string
  startDate: string
  endDate: string
  status: 'active' | 'upcoming' | 'expired'
}

type AssignmentsTableProps = {
  data: Assignment[]
  page: number
  pageSize: number
  total: number
  onEdit: (assignment: Assignment) => void
  onDelete: (assignment: Assignment) => void
  onPrevPage: () => void
  onNextPage: () => void
}

const statusVariantMap: Record<Assignment['status'], 'success' | 'warning' | 'destructive'> = {
  active: 'success',
  upcoming: 'warning',
  expired: 'destructive',
}

export function AssignmentsTable({
  data,
  page,
  pageSize,
  total,
  onEdit,
  onDelete,
  onPrevPage,
  onNextPage,
}: AssignmentsTableProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <DataTable
          data={data}
          hideContainer
          className="min-w-[820px]"
          rowClassName="transition hover:bg-slate-50"
          columns={[
            { accessorKey: 'surveyName', header: 'Survey Name' },
            {
              header: 'Assigned To',
              cell: ({ row }) => (
                <div>
                  <p className="font-medium text-slate-800">{row.original.assignedTo}</p>
                  <p className="text-xs text-slate-500">
                    {row.original.assignedToType === 'department'
                      ? 'Department'
                      : `Work ID: ${row.original.workId ?? '-'}`}
                  </p>
                </div>
              ),
            },
            { accessorKey: 'startDate', header: 'Start Date' },
            { accessorKey: 'endDate', header: 'End Date' },
            {
              header: 'Status',
              cell: ({ row }) => (
                <Badge variant={statusVariantMap[row.original.status]}>
                  {row.original.status.toUpperCase()}
                </Badge>
              ),
            },
            {
              header: 'Actions',
              cell: ({ row }) => (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(row.original)}
                    className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-600 transition hover:border-primary/40 hover:bg-primary/10"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(row.original)}
                    className="rounded-md border border-slate-200 px-2 py-1 text-xs text-rose-500 transition hover:border-rose-300 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ),
            },
          ]}
        />
      </div>
      {data.length === 0 && (
        <div className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
          No survey assignments yet. Use the buttons above to assign surveys.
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
