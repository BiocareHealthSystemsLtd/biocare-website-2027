import Link from 'next/link'

import { whatsappLink } from '@/lib/enquiry/whatsapp'
import { telLink, type SiteSettings } from '@/lib/site-settings'
import { Container } from './Container'
import { OpeningStatus } from './OpeningStatus'
import { SearchIcon } from './SearchForm'

const linkClass =
  'inline-flex min-h-11 items-center gap-2 whitespace-nowrap hover:underline focus-visible:outline-white!'

const iconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  strokeWidth: 1.5,
  'aria-hidden': true,
  className: 'shrink-0 stroke-sky',
} as const

export function TopBar({ settings }: { settings: SiteSettings }) {
  const { weekdayOpens, weekdayCloses, saturdayOpens, saturdayCloses } = settings
  return (
    <section aria-label="Call, message or search" className="bg-indigo text-label text-white">
      <Container className="flex items-center gap-x-4 md:gap-x-6">
        <a href={telLink(settings.salesPhone)} className={linkClass}>
          <svg {...iconProps}>
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
          </svg>
          <span>
            Sales <span className="tabular font-semibold">{settings.salesPhone}</span>
          </span>
        </a>
        <a href={whatsappLink('Hello Biocare, I have a question.')} className={linkClass}>
          <svg {...iconProps}>
            <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
          </svg>
          WhatsApp us
        </a>
        <p className="ml-auto hidden md:block">
          <OpeningStatus hours={{ weekdayOpens, weekdayCloses, saturdayOpens, saturdayCloses }} />
        </p>
        <Link
          href="/search"
          aria-label="Search equipment"
          className={`-mr-3 ml-auto w-11 justify-center md:ml-0 xl:hidden ${linkClass}`}
        >
          <SearchIcon className="stroke-sky" />
        </Link>
      </Container>
    </section>
  )
}
