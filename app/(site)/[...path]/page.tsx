import type { Metadata } from 'next'

import { movedOrNotFound } from '@/lib/redirects'

type Props = { params: Promise<{ path: string[] }> }

// Also set here: with only the title in not-found.tsx, the browser tab loses it once the page loads.
export const metadata: Metadata = { title: 'Page not found | Biocare' }

/** Any address without a page of its own: a redirect from the admin, or our "not found" page. */
export default async function UnknownPage({ params }: Props) {
  const { path } = await params
  return movedOrNotFound(`/${path.join('/')}`)
}
