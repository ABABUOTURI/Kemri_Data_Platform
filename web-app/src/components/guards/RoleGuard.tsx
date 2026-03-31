'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import type { UserRole } from '@/lib/auth'
import { useAuth } from '@/hooks/useAuth'
import { hasPermission } from '@/lib/permissions'

type RoleGuardProps = {
  role?: UserRole
  permission?: Parameters<typeof hasPermission>[1]
  children: React.ReactNode
}

export function RoleGuard({ role, permission, children }: RoleGuardProps) {
  const { user, restore } = useAuth()
  const router = useRouter()

  useEffect(() => {
    restore()
  }, [restore])

  useEffect(() => {
    if (!user) return
    if (role && user.role !== role) {
      router.replace('/unauthorized')
      return
    }
    if (permission && !hasPermission(user.role, permission)) {
      router.replace('/unauthorized')
    }
  }, [user, role, permission, router])

  if (!user) return null

  return <>{children}</>
}
