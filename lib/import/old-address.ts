import type { Payload } from 'payload'

/** Points an address of the old website at its new page, whether or not it was already listed. */
export async function sendOldAddress(payload: Payload, from: string, to: string) {
  const context = { skipRefresh: true }
  const { docs } = await payload.find({
    collection: 'redirects',
    where: { from: { equals: from } },
    limit: 1,
  })
  if (docs[0]?.to === to) return
  if (docs[0]) {
    await payload.update({ collection: 'redirects', id: docs[0].id, data: { to }, context })
  } else await payload.create({ collection: 'redirects', data: { from, to }, context })
}
