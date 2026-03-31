'use client'

import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'next/navigation'
import { SupervisorSidebar } from '@/components/supervisor/SupervisorSidebar'
import { SupervisorTopbar } from '@/components/supervisor/SupervisorTopbar'
import { ResponseHeader } from '@/components/response-details/ResponseHeader'
import { SectionRenderer } from '@/components/response-details/SectionRenderer'
import { ReviewPanel } from '@/components/response-details/ReviewPanel'
import { AnalyticsPanel } from '@/components/response-details/AnalyticsPanel'
import { MapView } from '@/components/response-details/MapView'
import { useResponseDetailsStore } from '@/store/useResponseDetailsStore'
import { emitAlert } from '@/lib/alerts'

export default function ResponseDetailsPage() {
  const params = useParams()
  const responseId = useMemo(() => String(params?.responseId ?? 'response-1'), [params])
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [toast, setToast] = useState('')

  const { response, surveySchema, loading, fetchResponse, updateStatus, subscribeToUpdates } =
    useResponseDetailsStore()

  const currentUserDepartment = useMemo(() => {
    if (typeof window === 'undefined') return ''
    const fromWindow = (window as any)?.currentUser?.department as string | undefined
    const fromStorage = localStorage.getItem('kemri-current-department') ?? undefined
    return fromWindow || fromStorage || 'Influenza'
  }, [])

  useEffect(() => {
    fetchResponse(responseId)
  }, [fetchResponse, responseId])

  useEffect(() => {
    const unsubscribe = subscribeToUpdates(responseId, () => {
      setToast('Response updated')
      emitAlert({ type: 'info', title: 'Response updated', message: 'New updates received.' })
      setTimeout(() => setToast(''), 2500)
    })
    return unsubscribe
  }, [responseId, subscribeToUpdates])

  if (loading || !response || !surveySchema) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
        Loading response...
      </div>
    )
  }

  if (currentUserDepartment && response.department !== currentUserDepartment) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">
        Access Denied. This response is outside your department.
      </div>
    )
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <SupervisorSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 bg-slate-900/30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-slate-50">
        <SupervisorTopbar
          userName="John Doe"
          department={response.department}
          notifications={1}
          notificationsList={[{ title: 'Response awaiting review.', time: 'Just now' }]}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <div className="flex-1 overflow-y-auto px-4 pb-10 pt-6 sm:px-6">
          <div className="space-y-6">
            <ResponseHeader response={response} />

            <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
              <div className="space-y-4">
                {surveySchema.sections.map((section) => (
                  <SectionRenderer
                    key={section.id}
                    section={section}
                    responses={response.responses}
                  />
                ))}
              </div>

              <div className="space-y-4">
                <div className="sticky top-6 space-y-4">
                  <ReviewPanel response={response} onUpdateStatus={updateStatus} />
                  <AnalyticsPanel />
                  <MapView gps={response.gps} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  )
}
