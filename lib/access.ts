import type { Access, FieldAccess } from 'payload'

export const roles = ['admin', 'editor', 'engineer', 'sales'] as const
export type Role = (typeof roles)[number]

type MaybeUser = { role?: string | null } | null | undefined

export function hasRole(user: MaybeUser, ...allowed: Role[]): boolean {
  return allowed.some((role) => role === user?.role)
}

export const isAdmin: Access = ({ req }) => hasRole(req.user, 'admin')
export const isAdminField: FieldAccess = ({ req }) => hasRole(req.user, 'admin')
export const isAdminOrEditor: Access = ({ req }) => hasRole(req.user, 'admin', 'editor')

/** Admins reach every account; everyone else only their own. */
export const isAdminOrSelf: Access = ({ req }) => {
  if (!req.user) return false
  if (hasRole(req.user, 'admin')) return true
  return { id: { equals: req.user.id } }
}
