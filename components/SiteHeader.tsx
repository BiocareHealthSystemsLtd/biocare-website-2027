import Image from 'next/image'
import Link from 'next/link'

import { Container } from './Container'
import { EcgLine } from './EcgLine'
import { DesktopNav, PhoneNav } from './MainNav'
import { QuoteButton } from './QuoteButton'

/** Stays in view on scroll while the top bar above it scrolls away. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 bg-white">
      <Container className="flex items-center gap-2 pt-3 pb-2 md:gap-4 lg:gap-8">
        <Link href="/" className="flex min-h-11 items-center">
          <Image
            src="/brand/biocare-logo.png"
            alt="Biocare Health Systems"
            width={1618}
            height={366}
            sizes="(min-width: 768px) 212px, 160px"
            preload
            className="h-[30px] w-auto min-[400px]:h-9 md:h-12"
          />
        </Link>
        <DesktopNav />
        <QuoteButton className="ml-auto px-2.5 text-label md:px-5 md:text-body" />
        <PhoneNav />
      </Container>
      <EcgLine />
    </header>
  )
}
