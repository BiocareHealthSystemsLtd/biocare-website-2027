import { redirectOldAddress } from '@/lib/redirects'

export function GET() {
  return redirectOldAddress('/faq', '/contact')
}
