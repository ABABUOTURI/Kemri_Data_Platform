'use client'

import { Eye, Trash2, ChevronLeft, ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { DataTable } from '@/components/tables/DataTable'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export type ResponseRecord = {
  id: string
  surveyName: string
  fieldStaffName: string
  department: string
  submittedAt: string
  status: 'completed' | 'pending' | 'draft'
}

type ResponseTableProps = {
  data: ResponseRecord[]
  page: number
  pageSize: number
  total: number
  onView: (record: ResponseRecord) => void
  onDelete: (record: ResponseRecord) => void
  onPrevPage: () => void
  onNextPage: () => void
}

const statusVariantMap: Record<ResponseRecord['status'], 'success' | 'warning' | 'destructive'> = {
  completed: 'success',
  pending: 'warning',
  draft: 'destructive',
}

export function ResponseTable({
  data,
  page,
  pageSize,
  total,
  onView,
  onDelete,
  onPrevPage,
  onNextPage,
}: ResponseTableProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <DataTable
          data={data}
          hideContainer
          className="min-w-[900px] [&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:bg-slate-50"
          rowClassName="transition hover:bg-slate-50"
          columns={[
            { accessorKey: 'surveyName', header: 'Survey Name' },
            { accessorKey: 'fieldStaffName', header: 'Field Staff Name' },
            { accessorKey: 'submittedAt', header: 'Date Submitted' },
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
                    onClick={() => onView(row.original)}
                    className="rounded-md border border-slate-200 px-2 py-1 text-xs text-slate-600 transition hover:border-primary/40 hover:bg-primary/10"
                  >
                    <Eye className="h-3.5 w-3.5" />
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
          No responses found.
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
