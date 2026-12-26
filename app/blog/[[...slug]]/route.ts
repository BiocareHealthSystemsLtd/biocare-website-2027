import type { NextRequest } from 'next/server'

import { redirectOldAddress } from '@/lib/redirects'

/** Articles of the previous website. */
export function GET({ nextUrl }: NextRequest) {
  return redirectOldAddress(nextUrl.pathname, '/insights')
}
