'use client'

import { useEffect, useMemo, useState } from 'react'
import type { AlertPayload } from '@/lib/alerts'

type AlertItem = AlertPayload & { id: string }

const COLOR_MAP: Record<NonNullable<AlertPayload['type']>, string> = {
  success: 'border-emerald-200/60 text-emerald-900',
  error: 'border-red-200/60 text-red-900',
  info: 'border-sky-200/60 text-sky-900',
  warning: 'border-amber-200/60 text-amber-900',
}

export function AlertCenter() {
  const [alerts, setAlerts] = useState<AlertItem[]>([])

  useEffect(() => {
    function handleAlert(event: Event) {
      const detail = (event as CustomEvent<AlertPayload>).detail
      if (!detail) return
      const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
      const item: AlertItem = { id, type: detail.type ?? 'info', ...detail }
      setAlerts((prev) => [item, ...prev].slice(0, 4))

      const timeout = detail.timeoutMs ?? 4000
      window.setTimeout(() => {
        setAlerts((prev) => prev.filter((a) => a.id !== id))
      }, timeout)
    }

    window.addEventListener('kemri-alert', handleAlert)
    return () => window.removeEventListener('kemri-alert', handleAlert)
  }, [])

  const containerClasses = useMemo(
    () =>
      'fixed right-6 top-6 z-[60] flex w-[320px] flex-col gap-3',
    []
  )

  if (!alerts.length) return null

  return (
    <div className={containerClasses}>
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className={`rounded-xl border bg-white/70 shadow-lg backdrop-blur-lg ${
            alert.variant === 'expanded' ? 'px-5 py-4' : 'px-4 py-3'
          } ${COLOR_MAP[alert.type ?? 'info']}`}
        >
          <div className="text-sm font-semibold">{alert.title}</div>
          {alert.variant === 'expanded' && alert.message ? (
            <div className="mt-2 text-xs opacity-80">{alert.message}</div>
          ) : alert.message ? (
            <div className="mt-1 text-[11px] opacity-70">{alert.message}</div>
          ) : null}
        </div>
      ))}
    </div>
  )
}
