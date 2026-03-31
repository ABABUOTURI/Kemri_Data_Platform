import type { UserRole } from './roles'

export type AuthSession = {
  workId: string
  role: UserRole
  displayName?: string
}

const STORAGE_KEY = 'kemri.auth.session.v1'

export function writeSession(session: AuthSession, persist: boolean) {
  try {
    const storage = persist ? window.localStorage : window.sessionStorage
    storage.setItem(STORAGE_KEY, JSON.stringify(session))
    ;(persist ? window.sessionStorage : window.localStorage).removeItem(STORAGE_KEY)
  } catch {
    // ignore storage errors
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
    window.sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}

export function readSession(): AuthSession | null {
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ?? window.sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as AuthSession
  } catch {
    return null
  }
}

