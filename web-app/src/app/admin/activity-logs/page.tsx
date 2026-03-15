"use client"

import { useMemo, useState } from "react"
import { Sidebar } from "@/components/dashboard/Sidebar"
import { Topbar } from "@/components/dashboard/Topbar"
import {
  ActivityLogsTable,
  type ActivityLogRecord,
} from "@/components/logs/ActivityLogsTable"
import { LogsFilters } from "@/components/logs/LogsFilters"

const logs: ActivityLogRecord[] = [
  {
    id: 1,
    user: "Supervisor John",
    table: "surveys",
    date: "2026-03-15 14:32",
    action: "Created Survey",
    gps_location: "-1.2921, 36.8219",
    ip_address: "192.168.1.23",
    device: "Chrome on Windows",
    department: "Malaria",
  },
  {
    id: 2,
    user: "Analyst David",
    table: "responses",
    date: "2026-03-15 12:11",
    action: "Exported Dataset",
    gps_location: "Nairobi, Kenya",
    ip_address: "192.168.1.45",
    device: "Firefox on Linux",
    department: "HIV",
  },
  {
    id: 3,
    user: "Admin Mary",
    table: "users",
    date: "2026-03-14 18:20",
    action: "Deleted User",
    gps_location: "Nakuru, Kenya",
    ip_address: "192.168.2.12",
    device: "Chrome on Windows",
    department: "IT",
  },
  {
    id: 4,
    user: "Supervisor John",
    table: "surveys",
    date: "2026-03-14 09:12",
    action: "Updated Department",
    gps_location: "-0.0236, 37.9062",
    ip_address: "192.168.1.19",
    device: "Safari on macOS",
    department: "Influenza",
  },
  {
    id: 5,
    user: "Admin Mary",
    table: "auth",
    date: "2026-03-13 08:51",
    action: "User Login",
    gps_location: "Mombasa, Kenya",
    ip_address: "10.0.1.2",
    device: "Chrome on Windows",
    department: "IT",
  },
  {
    id: 6,
    user: "Admin Mary",
    table: "auth",
    date: "2026-03-13 17:42",
    action: "User Logout",
    gps_location: "Mombasa, Kenya",
    ip_address: "10.0.1.2",
    device: "Chrome on Windows",
    department: "IT",
  },
  {
    id: 7,
    user: "Supervisor John",
    table: "surveys",
    date: "2026-03-12 11:09",
    action: "Updated Role",
    gps_location: "Eldoret, Kenya",
    ip_address: "192.168.1.88",
    device: "Mobile Android",
    department: "TB",
  },
]

const departments = ["All Departments", "Influenza", "Malaria", "HIV", "TB", "IT"]

export default function AdminActivityLogsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments")
  const [sortBy, setSortBy] = useState<"date" | "recent" | "az">("recent")
  const [page, setPage] = useState(1)
  const pageSize = 10

  const filteredLogs = useMemo(() => {
    let filtered = logs.filter((log) => {
      if (selectedDepartment !== "All Departments" && log.department !== selectedDepartment)
        return false
      return true
    })

    filtered = [...filtered].sort((a, b) => {
      if (sortBy === "az") return a.user.localeCompare(b.user)
      const dateA = new Date(a.date.replace(" ", "T")).getTime()
      const dateB = new Date(b.date.replace(" ", "T")).getTime()
      if (sortBy === "date") return dateA - dateB
      return dateB - dateA
    })

    return filtered
  }, [selectedDepartment, sortBy])

  const total = filteredLogs.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const visibleLogs = filteredLogs.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 bg-slate-900/30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-slate-50">
        <Topbar
          userName="John Doe"
          notifications={2}
          notificationsList={[
            { title: "Audit logs updated.", time: "20 mins ago" },
            { title: "New login detected.", time: "Yesterday" },
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-10 pt-6 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-start">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                System Activity Logs
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Track system activity including surveys created, datasets exported, user
                management actions, and login locations.
              </p>
            </div>
            <LogsFilters
              departments={departments}
              selectedDepartment={selectedDepartment}
              sortBy={sortBy}
              onDepartmentChange={setSelectedDepartment}
              onSortChange={setSortBy}
            />
          </div>

          <div className="mt-6">
            <ActivityLogsTable
              data={visibleLogs}
              page={page}
              pageSize={pageSize}
              total={total}
              onPrevPage={() => setPage((prev) => Math.max(1, prev - 1))}
              onNextPage={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
