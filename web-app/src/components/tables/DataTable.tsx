'use client'

import * as React from 'react'
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'

type DataTableProps<TData> = {
  columns: ColumnDef<TData, any>[]
  data: TData[]
  className?: string
  containerClassName?: string
  hideContainer?: boolean
  rowClassName?: string
}

export function DataTable<TData>({
  columns,
  data,
  className = '',
  containerClassName = '',
  hideContainer = false,
  rowClassName = '',
}: DataTableProps<TData>) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  const tableMarkup = (
    <table className={`w-full border-collapse text-sm ${className}`}>
      <thead className="bg-muted">
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th key={header.id} className="px-3 py-2 text-left font-medium text-muted-foreground">
                {header.isPlaceholder
                  ? null
                  : flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id} className={`border-t ${rowClassName}`}>
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id} className="px-3 py-2">
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )

  if (hideContainer) {
    return tableMarkup
  }

  return <div className={`rounded-md border bg-card ${containerClassName}`}>{tableMarkup}</div>
}

