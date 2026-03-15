'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { DataTable } from '@/components/tables/DataTable'
import type { ColumnDef } from '@tanstack/react-table'
import { RoleRowActions, type Permission } from '@/components/roles/RoleRowActions'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export type RoleRecord = {
  id: number
  role: string
  permissions: Permission[]
}

type RoleTableProps = {
  data: RoleRecord[]
  page: number
  pageSize: number
  total: number
  onPrevPage: () => void
  onNextPage: () => void
  onTogglePermission: (roleId: number, permission: Permission) => void
}

export function RoleTable({
  data,
  page,
  pageSize,
  total,
  onPrevPage,
  onNextPage,
  onTogglePermission,
}: RoleTableProps) {
  const columns: ColumnDef<RoleRecord>[] = [
    {
      header: 'No',
      cell: ({ row }) => <span className="text-slate-600">{row.index + 1}</span>,
    },
    { accessorKey: 'role', header: 'Role' },
    {
      accessorKey: 'permissions',
      header: 'Allowed Actions',
      cell: ({ getValue }) => {
        const permissions = getValue<Permission[]>()
        if (permissions.length === 0) {
          return <span className="text-sm text-slate-400">No permissions</span>
        }
        return (
          <div className="flex flex-wrap gap-2">
            {permissions.map((permission) => (
              <span
                key={permission}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600"
              >
                {permission}
              </span>
            ))}
          </div>
        )
      },
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <RoleRowActions
          permissions={row.original.permissions}
          onToggle={(permission) => onTogglePermission(row.original.id, permission)}
        />
      ),
    },
  ]

  return (
    <Card className="rounded-xl border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <DataTable columns={columns} data={data} hideContainer className="min-w-[720px]" />
      </div>
      {data.length === 0 && (
        <div className="border-t border-slate-200 px-4 py-6 text-center text-sm text-slate-500">
          No roles created yet.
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
