import type { UserRole } from '@/lib/auth'

export type Permission =
  | 'view_dashboard'
  | 'view_surveys'
  | 'create_survey'
  | 'edit_survey'
  | 'delete_survey'
  | 'assign_survey'
  | 'review_response'
  | 'manage_users'
  | 'manage_departments'
  | 'view_analytics'

export const rolePermissions: Record<UserRole, Permission[] | ['*']> = {
  admin: ['*'],
  supervisor: ['view_dashboard', 'view_surveys', 'assign_survey', 'review_response'],
  'data-analyst': ['view_dashboard', 'view_analytics', 'view_surveys'],
  field_staff: ['view_surveys'],
}

const routeAccess: Record<UserRole, string[]> = {
  admin: ['/admin'],
  supervisor: ['/supervisor'],
  'data-analyst': ['/data-analyst'],
  field_staff: ['/field-staff', '/surveys'],
}

export function hasPermission(role: UserRole, permission: Permission) {
  const perms = rolePermissions[role]
  if (!perms) return false
  if (perms.includes('*')) return true
  return perms.includes(permission)
}

export function canAccessRoute(role: string | undefined, pathname: string) {
  if (!role) return false
  const normalized = role === 'data_analyst' ? 'data-analyst' : (role as UserRole)
  const allowed = routeAccess[normalized] ?? []
  return allowed.some((base) => pathname.startsWith(base))
}
