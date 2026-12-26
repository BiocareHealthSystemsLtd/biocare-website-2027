import type { NextRequest } from 'next/server'

import { redirectOldAddress } from '@/lib/redirects'

/** The previous website kept every product and category at /products?product=... or ?category=... */
export function GET({ nextUrl }: NextRequest) {
  for (const name of ['product', 'category']) {
    const value = nextUrl.searchParams.get(name)?.trim().toLowerCase()
    if (value) return redirectOldAddress(`/products?${name}=${value}`, '/equipment')
  }
  return redirectOldAddress('/products', '/equipment')
}
