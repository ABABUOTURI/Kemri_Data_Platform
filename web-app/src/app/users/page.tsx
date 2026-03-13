import { DataTable } from '@/components/tables/DataTable'
import type { ColumnDef } from '@tanstack/react-table'

type UserRow = {
  name: string
  email: string
  role: string
  department: string
}

const columns: ColumnDef<UserRow>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'role', header: 'Role' },
  { accessorKey: 'department', header: 'Department' },
]

const data: UserRow[] = [
  { name: 'Admin User', email: 'admin@kemri.go.ke', role: 'admin', department: 'Malaria' },
]

export default function UsersPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Users</h1>
      <DataTable columns={columns} data={data} />
    </div>
  )
}

