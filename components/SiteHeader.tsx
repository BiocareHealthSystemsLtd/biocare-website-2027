import Image from 'next/image'
import Link from 'next/link'

import { whatsappLink } from '@/lib/enquiry/whatsapp'
import { EcgLine } from './EcgLine'

export function SiteHeader() {
  return (
    <header>
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-4 md:px-8">
        <Link href="/" className="flex min-h-11 items-center">
          <Image
            src="/brand/biocare-logo.png"
            alt="Biocare Health Systems"
            width={1618}
            height={366}
            sizes="(min-width: 768px) 230px, 160px"
            preload
            className="h-9 w-auto md:h-[52px]"
          />
        </Link>
        {/* Opens WhatsApp for now; points to /quote once the quote form exists (Phase 3). */}
        <a
          href={whatsappLink('Hello Biocare, I would like to request a quote for: ')}
          className="inline-flex h-12 items-center rounded-button bg-plum px-3 font-semibold whitespace-nowrap text-white hover:bg-plum-deep active:bg-plum-deep md:px-5"
        >
          Request a quote
        </a>
      </div>
      <EcgLine />
    </header>
  )
}
