import type { Access, FieldAccess } from 'payload'

export const roles = ['admin', 'editor', 'engineer', 'sales'] as const
export type Role = (typeof roles)[number]

export type MaybeUser = { role?: string | null } | null | undefined

export function hasRole(user: MaybeUser, ...allowed: Role[]): boolean {
  return allowed.some((role) => role === user?.role)
}

const allow =
  (...allowed: Role[]): Access =>
  ({ req }) =>
    hasRole(req.user, ...allowed)

const allowField =
  (...allowed: Role[]): FieldAccess =>
  ({ req }) =>
    hasRole(req.user, ...allowed)

export const isAdmin = allow('admin')
export const isAdminOrEditor = allow('admin', 'editor')
export const isAdminOrSales = allow('admin', 'sales')
export const isCatalogueStaff = allow('admin', 'editor', 'engineer')

export const isAdminField = allowField('admin')
export const isAdminOrEditorField = allowField('admin', 'editor')
export const isAdminOrEngineerField = allowField('admin', 'engineer')

export const anyone: Access = () => true

/** Admins reach every account; everyone else only their own. */
export const isAdminOrSelf: Access = ({ req }) => {
  if (!req.user) return false
  if (hasRole(req.user, 'admin')) return true
  return { id: { equals: req.user.id } }
}

/** Staff see drafts; visitors only see what has been published. */
export const staffOrPublished: Access = ({ req }) =>
  req.user ? true : { _status: { equals: 'published' } }
