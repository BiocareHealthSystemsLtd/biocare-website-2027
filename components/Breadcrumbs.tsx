import Link from 'next/link'

import { breadcrumbJsonLd, type Crumb } from '@/lib/seo/json-ld'
import { JsonLd } from './JsonLd'

/** The trail from the home page. The last crumb is the page itself. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const crumbs = [{ label: 'Home', href: '/' }, ...trail]
  return (
    <nav aria-label="Breadcrumb" className="text-label text-slate in-[.on-photo]:text-white">
      <ol className="flex flex-wrap items-center gap-x-2">
        {crumbs.map(({ label, href }, index) => {
          const last = index === crumbs.length - 1
          return (
            <li key={href} className="flex items-center gap-x-2">
              {last ? (
                <span aria-current="page">{label}</span>
              ) : (
                <>
                  <Link href={href} className="inline-flex min-h-11 items-center hover:underline">
                    {label}
                  </Link>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="2"
                    aria-hidden="true"
                    className="stroke-current"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </li>
          )
        })}
      </ol>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </nav>
  )
}
