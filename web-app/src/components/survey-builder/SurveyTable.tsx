'use client'

import { Card } from '@/components/ui/card'
import { DataTable } from '@/components/tables/DataTable'
import type { ColumnDef } from '@tanstack/react-table'
import { SurveyRowActions } from '@/components/survey-builder/SurveyRowActions'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export type SurveyStatus = 'draft' | 'published' | 'archived'

export type SurveyRecord = {
  id: number
  title: string
  department: string
  status: SurveyStatus
  questionsCount: number
  createdDate: string
  version_number: number
  is_active: boolean
  responses: number
}

type SurveyTableProps = {
  data: SurveyRecord[]
  page: number
  pageSize: number
  total: number
  onEdit: (survey: SurveyRecord) => void
  onAddQuestions: (survey: SurveyRecord) => void
  onDelete: (survey: SurveyRecord) => void
  onPreview: (survey: SurveyRecord) => void
  onTogglePublish: (survey: SurveyRecord) => void
  onPrevPage: () => void
  onNextPage: () => void
}

const statusStyles: Record<SurveyStatus, string> = {
  draft: 'bg-amber-50 text-amber-700 border-amber-200',
  published: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  archived: 'bg-slate-100 text-slate-700 border-slate-200',
}

export function SurveyTable({
  data,
  page,
  pageSize,
  total,
  onEdit,
  onAddQuestions,
  onDelete,
  onPreview,
  onTogglePublish,
  onPrevPage,
  onNextPage,
}: SurveyTableProps) {
  const columns: ColumnDef<SurveyRecord>[] = [
    {
      header: 'No',
      cell: ({ row }) => <span className="text-slate-600">{row.index + 1}</span>,
    },
    { accessorKey: 'title', header: 'Survey Title' },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ getValue }) => {
        const status = getValue<SurveyStatus>()
        return (
          <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}>
            {status === 'draft' ? 'Draft' : status === 'published' ? 'Published' : 'Archived'}
          </span>
        )
      },
    },
    { accessorKey: 'questionsCount', header: 'Questions Count' },
    { accessorKey: 'createdDate', header: 'Created Date' },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <SurveyRowActions
          onEdit={() => onEdit(row.original)}
          onAddQuestions={() => onAddQuestions(row.original)}
          onDelete={() => onDelete(row.original)}
          onPreview={() => onPreview(row.original)}
          onTogglePublish={() => onTogglePublish(row.original)}
          isPublished={row.original.status === 'published'}
        />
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
          className="min-w-[900px]"
          rowClassName="transition hover:bg-slate-50"
        />
      </div>
      {data.length === 0 && (
        <div className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
          No surveys created yet. Click &quot;Create Survey&quot; to begin.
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
