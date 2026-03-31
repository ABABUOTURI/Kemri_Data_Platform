export type UserRole = 'admin' | 'supervisor' | 'data-analyst'

export function roleHomePath(role: UserRole): string {
  switch (role) {
    case 'admin':
      return '/admin/dashboard'
    case 'supervisor':
      return '/supervisor/dashboard'
    case 'data-analyst':
      return '/data-analyst/dashboard'
  }
}

