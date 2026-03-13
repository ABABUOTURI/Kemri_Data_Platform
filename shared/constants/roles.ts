export const ROLES = { ADMIN: 'admin', SUPERVISOR: 'supervisor', FIELD_STAFF: 'field_staff', DATA_ANALYST: 'data_analyst' } as const; export type Role = (typeof ROLES)[keyof typeof ROLES];
