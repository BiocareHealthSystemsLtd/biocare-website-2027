'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef } from 'react'

import { companyNav, mainNav } from '@/lib/navigation'
import { EquipmentMenu, type MenuGroup } from './EquipmentMenu'
import { SearchForm } from './SearchForm'

const isCurrent = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`)

export function DesktopNav({ equipment }: { equipment: MenuGroup[] }) {
  const pathname = usePathname()
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex gap-6 font-medium">
        {mainNav.map(({ label, href }) => {
          const current = isCurrent(pathname, href)
          return (
            <li key={href} className="flex">
              <Link
                href={href}
                aria-current={current ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center border-b-2 hover:text-plum ${
                  current ? 'border-plum text-plum' : 'border-transparent'
                }`}
              >
                {label}
              </Link>
              {href === '/equipment' && equipment.length > 0 && (
                <EquipmentMenu groups={equipment} />
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

const phoneLinks = [...mainNav, ...companyNav.filter(({ href }) => href !== '/about')]

/** A native disclosure, so the menu opens even before or without JavaScript. */
export function PhoneNav() {
  const pathname = usePathname()
  const menu = useRef<HTMLDetailsElement>(null)
  const close = () => menu.current?.removeAttribute('open')

  return (
    <details
      ref={menu}
      className="group lg:hidden"
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return
        close()
        menu.current?.querySelector('summary')?.focus()
      }}
    >
      <summary
        aria-label="Menu"
        className="flex size-11 cursor-pointer list-none items-center justify-center rounded-button border border-rule [&::-webkit-details-marker]:hidden"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.5"
          aria-hidden="true"
          className="stroke-ink"
        >
          <path d="M4 7h16M4 12h16M4 17h16" className="group-open:hidden" />
          <path d="M6 6l12 12M18 6L6 18" className="hidden group-open:block" />
        </svg>
      </summary>
      <nav
        aria-label="Main"
        className="absolute inset-x-0 top-full max-h-[70vh] overflow-y-auto border-b border-rule bg-white px-4 py-2 shadow-menu md:px-8"
      >
        <SearchForm className="my-2" />
        <ul>
          {phoneLinks.map(({ label, href }) => (
            <li key={href} className="border-b border-rule last:border-b-0">
              <Link
                href={href}
                onClick={close}
                aria-current={isCurrent(pathname, href) ? 'page' : undefined}
                className="flex min-h-12 items-center font-medium aria-[current=page]:text-plum"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  )
}
