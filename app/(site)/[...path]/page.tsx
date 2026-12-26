import { notFound } from 'next/navigation'

/** Any address without a page of its own gets our "not found" page, with the header and footer. */
export default function UnknownPage() {
  notFound()
}
