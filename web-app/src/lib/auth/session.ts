import type { UserRole } from './roles'
import { clearAuthCookies, readStoredSession, storeSession } from '@/lib/auth'
import { emitAlert } from '@/lib/alerts'

export type AuthSession = {
  workId: string
  role: UserRole
  displayName?: string
}

const STORAGE_KEY = 'kemri.auth.session.v2'

export function writeSession(session: AuthSession, _persist: boolean) {
  storeSession({
    user: {
      id: session.workId,
      name: session.displayName ?? session.workId,
      role: session.role,
    },
    isAuthenticated: true,
  })
  if (typeof document !== 'undefined') {
    document.cookie = 'kemri_auth=1; Path=/; SameSite=Lax'
    document.cookie = `kemri_role=${session.role}; Path=/; SameSite=Lax`
    window.dispatchEvent(new Event('kemri-auth-changed'))
  }
}

export function clearSession() {
  clearAuthCookies()
  try {
    window.sessionStorage.removeItem(STORAGE_KEY)
    window.dispatchEvent(new Event('kemri-auth-changed'))
    emitAlert({ type: 'info', title: 'Logged out', message: 'You have been signed out.' })
  } catch {
    // ignore
  }
}

export function readSession(): AuthSession | null {
  const session = readStoredSession()
  if (!session?.user) return null
  return {
    workId: session.user.id,
    role: session.user.role,
    displayName: session.user.name,
  }
}
