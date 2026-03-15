'use client'

import { DataTable } from '@/components/tables/DataTable'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { UserRowActions } from '@/components/admin/UserRowActions'
import type { ColumnDef } from '@tanstack/react-table'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export type UserRecord = {
  id: string
  workId: string
  name: string
  email: string
  phone: string
  dateAdded: string
  role: string
  department: string
  status: 'Active' | 'Inactive'
}

type UserTableProps = {
  data: UserRecord[]
  onEdit: (user: UserRecord) => void
  onDeactivate: (user: UserRecord) => void
  onActivate: (user: UserRecord) => void
  onResetPassword: (user: UserRecord) => void
}

export function UserTable({
  data,
  onEdit,
  onDeactivate,
  onActivate,
  onResetPassword,
}: UserTableProps) {
  const columns: ColumnDef<UserRecord>[] = [
    {
      header: 'No',
      cell: ({ row }) => <span className="text-slate-600">{row.index + 1}</span>,
    },
    { accessorKey: 'workId', header: 'Work_ID' },
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'email', header: 'Email' },
    { accessorKey: 'phone', header: 'Phone' },
    { accessorKey: 'dateAdded', header: 'Date Added' },
    { accessorKey: 'role', header: 'Role' },
    { accessorKey: 'department', header: 'Department' },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ getValue }) => {
        const status = getValue<'Active' | 'Inactive'>()
        const styles =
          status === 'Active'
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
            : 'bg-rose-50 text-rose-700 border-rose-200'
        return (
          <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${styles}`}>
            {status}
          </span>
        )
      },
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <UserRowActions
          onEdit={() => onEdit(row.original)}
          onDeactivate={() => onDeactivate(row.original)}
          onActivate={() => onActivate(row.original)}
          onResetPassword={() => onResetPassword(row.original)}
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
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-4 py-3 text-sm text-slate-500">
        <Button
          variant="ghost"
          size="sm"
          className="text-slate-500 hover:bg-primary/10 hover:text-primary"
        >
          1–10 of members
        </Button>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
          >
            Page 1 of 12
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
          >
            Next
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
