import { movedOrNotFound } from '@/lib/redirects'

type Props = { params: Promise<{ path: string[] }> }

/** Any address without a page of its own: a redirect from the admin, or our "not found" page. */
export default async function UnknownPage({ params }: Props) {
  const { path } = await params
  return movedOrNotFound(`/${path.join('/')}`)
}
