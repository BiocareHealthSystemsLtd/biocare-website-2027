import { notFound, permanentRedirect } from 'next/navigation'

import { connect } from './connect'

/** Where an old address now lives, from the Redirects list in the admin. */
export async function findRedirect(from: string): Promise<string | null> {
  const payload = await connect()
  if (!payload) return null
  const { docs } = await payload.find({
    collection: 'redirects',
    where: { from: { equals: from } },
    limit: 1,
    depth: 0,
  })
  return docs[0]?.to ?? null
}

/** Sends an address of the previous website on for good. Every one has somewhere to go. */
export async function redirectOldAddress(from: string, fallback: string): Promise<Response> {
  const to = (await findRedirect(from)) ?? fallback
  return new Response(null, {
    status: 301,
    // Vercel keeps the answer for five minutes; browsers ask again, so a correction takes effect.
    headers: { Location: to, 'Cache-Control': 'public, max-age=0, s-maxage=300' },
  })
}

/** For a page that does not exist: follow a redirect if staff added one, otherwise "not found". */
export async function movedOrNotFound(path: string): Promise<never> {
  const to = await findRedirect(path)
  if (to) permanentRedirect(to)
  notFound()
}
