export type UserRole = 'admin' | 'supervisor' | 'data-analyst' | 'field_staff'

export type AuthUser = {
  id: string
  name: string
  role: UserRole
  department?: string
  email?: string
}

export type AuthSession = {
  user: AuthUser | null
  isAuthenticated: boolean
  lastLogin?: string
}

const STORAGE_KEY = 'kemri.auth.session.v2'

export function normalizeRole(role: string): UserRole {
  if (role === 'data_analyst') return 'data-analyst'
  return role as UserRole
}

export function storeSession(session: AuthSession) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  } catch {
    // ignore
  }
}

export function readStoredSession(): AuthSession | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as AuthSession
  } catch {
    return null
  }
}

export function clearStoredSession() {
  try {
    window.sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
}

export function setAuthCookies(role: UserRole) {
  if (typeof document === 'undefined') return
  document.cookie = `kemri_auth=1; Path=/; SameSite=Lax`
  document.cookie = `kemri_role=${role}; Path=/; SameSite=Lax`
}

export function clearAuthCookies() {
  if (typeof document === 'undefined') return
  document.cookie = 'kemri_auth=; Path=/; Max-Age=0'
  document.cookie = 'kemri_role=; Path=/; Max-Age=0'
}
