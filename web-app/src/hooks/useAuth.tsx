'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { AuthSession, AuthUser } from '@/lib/auth'
import { clearAuthCookies, normalizeRole, readStoredSession, setAuthCookies, storeSession } from '@/lib/auth'

type AuthContextValue = {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (user: AuthUser) => void
  logout: () => void
  restore: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)

  const restore = useCallback(() => {
    const session = readStoredSession()
    if (session?.user) {
      setUser(session.user)
      setAuthCookies(session.user.role)
    }
  }, [])

  useEffect(() => {
    restore()
  }, [restore])

  useEffect(() => {
    const handleAuthChange = () => restore()
    window.addEventListener('kemri-auth-changed', handleAuthChange)
    return () => window.removeEventListener('kemri-auth-changed', handleAuthChange)
  }, [restore])

  const login = useCallback((authUser: AuthUser) => {
    const normalized: AuthUser = {
      ...authUser,
      role: normalizeRole(authUser.role),
    }
    setUser(normalized)
    const session: AuthSession = { user: normalized, isAuthenticated: true }
    storeSession(session)
    setAuthCookies(normalized.role)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    storeSession({ user: null, isAuthenticated: false })
    clearAuthCookies()
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
      restore,
    }),
    [user, login, logout, restore]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return ctx
}
