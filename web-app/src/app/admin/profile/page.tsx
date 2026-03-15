'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { Topbar } from '@/components/dashboard/Topbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function AdminProfilePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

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
            { title: 'Profile updated successfully.', time: 'Today' },
            { title: 'Security review pending.', time: 'Yesterday' },
          ]}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-10 pt-6 sm:px-6">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Edit Profile
            </h1>
            <p className="text-sm text-slate-500">Manage your account details and preferences.</p>
          </div>

          <Card className="max-w-3xl">
            <CardHeader>
              <CardTitle>Profile Details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm text-slate-600">
                Full Name
                <input
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  defaultValue="John Doe"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-600">
                Email
                <input
                  type="email"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  defaultValue="john.doe@kemri.go.ke"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-600">
                Phone
                <input
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  defaultValue="+254 700 123 456"
                />
              </label>
              <label className="space-y-2 text-sm text-slate-600">
                Role
                <input
                  className="h-10 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 text-sm text-slate-700"
                  defaultValue="Administrator"
                  readOnly
                />
              </label>
              <label className="space-y-2 text-sm text-slate-600 sm:col-span-2">
                Department
                <input
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  defaultValue="Epidemiology"
                />
              </label>
              <div className="sm:col-span-2">
                <Button>Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
