import type { UserRole } from './roles'

export type DemoUser = {
  role: UserRole
  workId: string
  password: string
  displayName: string
}

export const DEMO_USERS: DemoUser[] = [
  {
    role: 'admin',
    workId: 'ADM001',
    password: 'Kemri@123',
    displayName: 'Admin User',
  },
  {
    role: 'supervisor',
    workId: 'SUP001',
    password: 'Kemri@123',
    displayName: 'Supervisor User',
  },
  {
    role: 'data-analyst',
    workId: 'DA001',
    password: 'Kemri@123',
    displayName: 'Data Analyst User',
  },
  {
    role: 'field_staff',
    workId: 'FS001',
    password: 'Kemri@123',
    displayName: 'Field Staff User',
  },
]

export function findDemoUserByWorkId(workIdRaw: string): DemoUser | null {
  const workId = workIdRaw.trim().toUpperCase()
  if (!workId) return null
  return DEMO_USERS.find((u) => u.workId.toUpperCase() === workId) ?? null
}
