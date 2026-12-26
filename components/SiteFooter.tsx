import Link from 'next/link'

import { whatsappLink } from '@/lib/enquiry/whatsapp'
import { companyNav, legalNav, mainNav, type NavItem } from '@/lib/navigation'
import { formatTime, telLink, type SiteSettings } from '@/lib/site-settings'
import { CookieChoice } from './Analytics'
import { Container } from './Container'

const linkClass =
  'inline-flex min-h-11 items-center hover:underline focus-visible:outline-white!'

function LinkList({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-2 text-h3 font-semibold">{title}</h2>
      <ul>
        {items.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} className={linkClass}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-indigo text-white">
      <Container className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr_1.3fr]">
        <LinkList title="Products and service" items={mainNav.slice(0, 4)} />
        <LinkList title="Company" items={companyNav} />
        <section>
          <h2 className="mb-2 text-h3 font-semibold">Talk to us</h2>
          <ul>
            <li>
              <a href={telLink(settings.salesPhone)} className={`tabular ${linkClass}`}>
                Sales {settings.salesPhone}
              </a>
            </li>
            <li>
              <a href={telLink(settings.officePhone)} className={`tabular ${linkClass}`}>
                Office {settings.officePhone}
              </a>
            </li>
            <li>
              <a href={whatsappLink('Hello Biocare, I have a question.')} className={linkClass}>
                Ask on WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${settings.email}`} className={`break-all ${linkClass}`}>
                {settings.email}
              </a>
            </li>
          </ul>
        </section>
        <section>
          <h2 className="mb-2 text-h3 font-semibold">Showroom</h2>
          <address className="py-2 not-italic">
            Biocare Health Systems Limited
            <br />
            {settings.address}
          </address>
          <p className="tabular py-2">
            Mon to Fri {formatTime(settings.weekdayOpens)} to {formatTime(settings.weekdayCloses)}
            <br />
            Sat {formatTime(settings.saturdayOpens)} to {formatTime(settings.saturdayCloses)}
            <br />
            Closed on Sunday and public holidays
          </p>
        </section>
      </Container>
      <Container className="flex flex-wrap items-center gap-x-6 border-t border-sky/40 py-3 text-label">
        <p className="py-2 md:mr-auto">
          © {new Date().getFullYear()} Biocare Health Systems Limited
        </p>
        {legalNav.map(({ label, href }) => (
          <Link key={href} href={href} className={linkClass}>
            {label}
          </Link>
        ))}
        <CookieChoice className={linkClass} />
      </Container>
    </footer>
  )
}
