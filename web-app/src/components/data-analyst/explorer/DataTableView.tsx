'use client'

import { useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Eye, ChevronUp, ChevronDown, X } from 'lucide-react'

type ColumnField = {
  id: string
  label: string
}

type DataTableViewProps = {
  data: Record<string, any>[]
  columns: ColumnField[]
  page: number
  pageSize: number
  total: number
  sortKey: string | null
  sortDirection: 'asc' | 'desc'
  onSort: (key: string) => void
  onHideColumn: (key: string) => void
  onRowClick: (row: Record<string, any>) => void
  onPrevPage: () => void
  onNextPage: () => void
  onPageSizeChange: (value: number) => void
}

export function DataTableView({
  data,
  columns,
  page,
  pageSize,
  total,
  sortKey,
  sortDirection,
  onSort,
  onHideColumn,
  onRowClick,
  onPrevPage,
  onNextPage,
  onPageSizeChange,
}: DataTableViewProps) {
  const displayColumns = useMemo(() => columns, [columns])

  return (
    <Card className="rounded-xl border-slate-200 bg-white/70 shadow-sm backdrop-blur">
      <div className="overflow-x-auto">
        <table className="min-w-[900px] w-full border-collapse text-sm">
          <thead className="sticky top-0 bg-slate-100">
            <tr>
              {displayColumns.map((column) => (
                <th
                  key={column.id}
                  className="border-b border-slate-200 px-3 py-2 text-left text-xs font-semibold text-slate-600"
                >
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="flex items-center gap-1 text-slate-600 hover:text-slate-900"
                      onClick={() => onSort(column.id)}
                    >
                      {column.label}
                      {sortKey === column.id ? (
                        sortDirection === 'asc' ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        )
                      ) : null}
                    </button>
                    <button
                      type="button"
                      className="text-slate-400 hover:text-slate-600"
                      onClick={() => onHideColumn(column.id)}
                      aria-label={`Hide ${column.label}`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                </th>
              ))}
              <th className="border-b px-3 py-2 text-left text-xs font-semibold text-slate-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr
                key={`${row.id}-${index}`}
                className="cursor-pointer border-b transition hover:bg-slate-50"
                onClick={() => onRowClick(row)}
              >
                {displayColumns.map((column) => (
                  <td key={`${row.id}-${column.id}`} className="px-3 py-3 text-slate-700">
                    {row[column.id]}
                  </td>
                ))}
                <td className="px-3 py-3">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600 hover:border-primary/40 hover:bg-primary/10"
                  >
                    <Eye className="h-3 w-3" />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.length === 0 && (
        <div className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
          No data found.
        </div>
      )}
      {total > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-4 py-3 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-slate-500 hover:bg-primary/10 hover:text-primary"
            >
              {Math.min(total, page * pageSize - (pageSize - 1))}–{Math.min(total, page * pageSize)} of {total}
            </Button>
            <select
              className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs text-slate-600"
              value={pageSize}
              onChange={(event) => onPageSizeChange(Number(event.target.value))}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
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
              disabled={page * pageSize >= total}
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
