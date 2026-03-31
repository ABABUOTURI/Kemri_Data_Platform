'use client'

import { useEffect, useRef, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'

type SessionTimeoutProps = {
  idleMinutes?: number
  warningMinutes?: number
}

export function SessionTimeout({ idleMinutes = 25, warningMinutes = 2 }: SessionTimeoutProps) {
  const { logout, isAuthenticated } = useAuth()
  const [warningOpen, setWarningOpen] = useState(false)
  const warningTimer = useRef<number | null>(null)
  const logoutTimer = useRef<number | null>(null)

  const idleMs = idleMinutes * 60 * 1000
  const warningMs = warningMinutes * 60 * 1000

  function clearTimers() {
    if (warningTimer.current) window.clearTimeout(warningTimer.current)
    if (logoutTimer.current) window.clearTimeout(logoutTimer.current)
  }

  function scheduleTimers() {
    clearTimers()
    warningTimer.current = window.setTimeout(() => setWarningOpen(true), idleMs - warningMs)
    logoutTimer.current = window.setTimeout(() => {
      setWarningOpen(false)
      logout()
    }, idleMs)
  }

  useEffect(() => {
    if (!isAuthenticated) return
    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'] as const

    const handleActivity = () => {
      if (warningOpen) setWarningOpen(false)
      scheduleTimers()
    }

    events.forEach((event) => window.addEventListener(event, handleActivity))
    scheduleTimers()

    return () => {
      clearTimers()
      events.forEach((event) => window.removeEventListener(event, handleActivity))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [warningOpen, isAuthenticated])

  if (!warningOpen || !isAuthenticated) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
        <div className="text-lg font-semibold text-foreground">Session expiring</div>
        <p className="mt-2 text-sm text-muted-foreground">
          You have been inactive. You will be signed out soon for security reasons.
        </p>
        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            onClick={logout}
            className="rounded-md border border-border px-4 py-2 text-sm text-foreground"
          >
            Sign out
          </button>
          <button
            onClick={() => {
              setWarningOpen(false)
              scheduleTimers()
            }}
            className="rounded-md bg-kemri-primary px-4 py-2 text-sm font-semibold text-white"
          >
            Stay signed in
          </button>
        </div>
      </div>
    </div>
  )
}
