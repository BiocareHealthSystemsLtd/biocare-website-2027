import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

type Status = { _status?: string | null }

/**
 * Shows a saved change on the public site straight away. Categories, brands and products appear in
 * the menu and on each other's pages, so every page is rebuilt on its next visit.
 * Scripts run outside the website and pass `context: { skipRefresh: true }`.
 */
export const refreshAfterChange: CollectionAfterChangeHook = ({ doc, previousDoc, req }) => {
  const isPublic = ({ _status }: Status) => _status === undefined || _status === 'published'
  if (!req.context.skipRefresh && (isPublic(doc) || (previousDoc?.id && isPublic(previousDoc)))) {
    revalidatePath('/', 'layout')
  }
  return doc
}

export const refreshAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  if (!req.context.skipRefresh) revalidatePath('/', 'layout')
  return doc
}
