"use client"

import { Card } from "@/components/ui/card"
import { DataTable } from "@/components/tables/DataTable"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

export type ActivityLogRecord = {
  id: number
  user: string
  table: string
  date: string
  action: string
  gps_location: string
  ip_address: string
  device: string
  department: string
}

type ActivityLogsTableProps = {
  data: ActivityLogRecord[]
  page: number
  pageSize: number
  total: number
  onPrevPage: () => void
  onNextPage: () => void
}

const getActionBadgeStyles = (action: string) => {
  const lower = action.toLowerCase()
  if (lower.includes("create")) return "bg-emerald-50 text-emerald-700 border-emerald-200"
  if (lower.includes("delete")) return "bg-rose-50 text-rose-700 border-rose-200"
  if (lower.includes("export")) return "bg-sky-50 text-sky-700 border-sky-200"
  if (lower.includes("login")) return "bg-purple-50 text-purple-700 border-purple-200"
  if (lower.includes("logout")) return "bg-slate-100 text-slate-700 border-slate-200"
  if (lower.includes("update")) return "bg-amber-50 text-amber-700 border-amber-200"
  return "bg-slate-100 text-slate-700 border-slate-200"
}

export function ActivityLogsTable({
  data,
  page,
  pageSize,
  total,
  onPrevPage,
  onNextPage,
}: ActivityLogsTableProps) {
  const columns: ColumnDef<ActivityLogRecord>[] = [
    {
      header: "No",
      cell: ({ row }) => <span className="text-slate-600">{row.index + 1}</span>,
    },
    { accessorKey: "user", header: "User" },
    { accessorKey: "table", header: "Table" },
    { accessorKey: "date", header: "Date" },
    {
      accessorKey: "action",
      header: "Action",
      cell: ({ getValue }) => {
        const action = getValue<string>()
        return (
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${getActionBadgeStyles(
              action
            )}`}
          >
            {action}
          </span>
        )
      },
    },
    { accessorKey: "gps_location", header: "GPS Location" },
    { accessorKey: "ip_address", header: "IP Address" },
    { accessorKey: "device", header: "Device" },
  ]

  return (
    <Card className="rounded-xl border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <DataTable
          columns={columns}
          data={data}
          hideContainer
          className="min-w-[980px]"
          rowClassName="transition hover:bg-slate-50"
        />
      </div>
      {data.length === 0 && (
        <div className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
          No system activity logs available.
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
