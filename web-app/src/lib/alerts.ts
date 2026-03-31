export type AlertPayload = {
  type?: 'success' | 'error' | 'info' | 'warning'
  variant?: 'compact' | 'expanded'
  title: string
  message?: string
  timeoutMs?: number
}

export function emitAlert(payload: AlertPayload) {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent('kemri-alert', { detail: payload }))
}
