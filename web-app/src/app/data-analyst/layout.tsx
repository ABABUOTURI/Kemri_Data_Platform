import type { ReactNode } from 'react'
import { DataAnalystSidebar } from '@/components/data-analyst/Sidebar'
import { DataAnalystTopbar } from '@/components/data-analyst/Topbar'

export default function DataAnalystLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <DataAnalystSidebar />
      <div className="flex min-w-0 flex-1 flex-col pl-64">
        <DataAnalystTopbar
          name="Analyst Jane"
          notifications={3}
          notificationsList={[
            { title: 'New dataset uploaded.', time: '5 mins ago' },
            { title: 'Cleaning job completed.', time: '1 hour ago' },
          ]}
        />
        <main className="flex-1 overflow-y-auto px-6 pb-10 pt-6">{children}</main>
      </div>
    </div>
  )
}
