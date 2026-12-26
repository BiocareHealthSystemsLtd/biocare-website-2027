import type { Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { whatsappLink } from '@/lib/enquiry/whatsapp'

export const metadata: Metadata = {
  title: 'Page not found | Biocare',
  description: 'There is no page at this address on the Biocare Health Systems website.',
}

const linkClass = 'font-semibold text-blue underline underline-offset-4 hover:text-ink'

export default function NotFound() {
  return (
    <Container className="flex flex-col gap-4 py-12 md:py-16">
      <h1 className="text-h1 font-bold">There is no page at this address</h1>
      <p className="max-w-[60ch] text-lead">
        It may have moved, or it may not be ready yet. Go back to the{' '}
        <Link href="/" className={linkClass}>
          home page
        </Link>
        , or{' '}
        <a
          href={whatsappLink('Hello Biocare, I could not find a page on your website. I need: ')}
          className={linkClass}
        >
          ask us on WhatsApp
        </a>{' '}
        and we will help you find it.
      </p>
    </Container>
  )
}
