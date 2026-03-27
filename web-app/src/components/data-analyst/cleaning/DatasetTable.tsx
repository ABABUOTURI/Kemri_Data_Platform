'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type DatasetTableProps = {
  data: Record<string, any>[]
  columns: string[]
  page: number
  pageSize: number
  total: number
  onCellChange: (rowIndex: number, column: string, value: string) => void
  isMissing: (row: Record<string, any>, column: string) => boolean
  isOutlier: (row: Record<string, any>, column: string) => boolean
  onPrevPage: () => void
  onNextPage: () => void
}

export function DatasetTable({
  data,
  columns,
  page,
  pageSize,
  total,
  onCellChange,
  isMissing,
  isOutlier,
  onPrevPage,
  onNextPage,
}: DatasetTableProps) {
  return (
    <Card className="rounded-xl border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-[960px] w-full border-collapse text-sm">
          <thead className="sticky top-0 bg-slate-100">
            <tr>
              {columns.map((column) => (
                <th key={column} className="border-b border-slate-200 px-3 py-2 text-left text-xs font-semibold text-slate-600">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr key={`${row.id}-${rowIndex}`} className="border-b hover:bg-slate-50">
                {columns.map((column) => {
                  const missing = isMissing(row, column)
                  const outlier = isOutlier(row, column)
                  return (
                    <td key={`${row.id}-${column}`} className="px-3 py-2">
                      <input
                        className={`h-8 w-full rounded-lg border px-2 text-xs ${
                          missing
                            ? 'border-amber-300 bg-amber-50'
                            : outlier
                            ? 'border-rose-300 bg-rose-50'
                            : 'border-slate-200 bg-white'
                        }`}
                        value={row[column] ?? ''}
                        onChange={(event) => onCellChange(rowIndex, column, event.target.value)}
                      />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.length === 0 && (
        <div className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
          No data available.
        </div>
      )}
      {total > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-4 py-3 text-sm text-slate-500">
          <Button variant="ghost" size="sm" className="text-slate-500 hover:bg-primary/10 hover:text-primary">
            {Math.min(total, page * pageSize - (pageSize - 1))}–{Math.min(total, page * pageSize)} of {total}
          </Button>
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
