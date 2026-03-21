'use client'

import { Card } from '@/components/ui/card'
import { DataTable } from '@/components/tables/DataTable'
import type { ColumnDef } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react'
import type { SurveyRecord } from '@/components/surveys/SurveyPreviewModal'

type SurveyTableProps = {
  data: SurveyRecord[]
  page: number
  pageSize: number
  total: number
  onPrevPage: () => void
  onNextPage: () => void
  onPreview: (survey: SurveyRecord) => void
  showDepartment?: boolean
}

export function SurveyTable({
  data,
  page,
  pageSize,
  total,
  onPrevPage,
  onNextPage,
  onPreview,
  showDepartment = true,
}: SurveyTableProps) {
  const columns: ColumnDef<SurveyRecord>[] = [
    {
      header: 'No',
      cell: ({ row }) => <span className="text-slate-600">{row.index + 1}</span>,
    },
    ...(showDepartment ? [{ accessorKey: 'department', header: 'Department' } as ColumnDef<SurveyRecord>] : []),
    { accessorKey: 'supervisor', header: 'Supervisor' },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ getValue }) => {
        const status = getValue<'Pending' | 'Completed' | 'In Progress'>()
        const styles =
          status === 'Completed'
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
            : status === 'Pending'
            ? 'bg-amber-50 text-amber-700 border-amber-200'
            : 'bg-sky-50 text-sky-700 border-sky-200'
        return (
          <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${styles}`}>
            {status}
          </span>
        )
      },
    },
    {
      id: 'preview',
      header: 'Preview',
      cell: ({ row }) => (
        <Button
          variant="outline"
          size="sm"
          className="gap-2 bg-transparent hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
          onClick={() => onPreview(row.original)}
        >
          <Eye className="h-4 w-4" />
          View
        </Button>
      ),
    },
  ]

  return (
    <Card className="rounded-xl border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <DataTable
          columns={columns}
          data={data}
          hideContainer
          className="min-w-[720px]"
          rowClassName="transition hover:bg-slate-50"
        />
      </div>
      {data.length === 0 && (
        <div className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
          No surveys available.
        </div>
      )}
      {total > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-4 py-3 text-sm text-slate-500">
          <Button
            variant="ghost"
            size="sm"
            className="text-slate-500 hover:bg-primary/10 hover:text-primary"
          >
            {Math.min(total, page * pageSize - (pageSize - 1))}–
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
