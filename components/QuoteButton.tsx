import Link from 'next/link'
import type { ReactNode } from 'react'

type QuoteButtonProps = { item?: string; className?: string; children?: ReactNode }

/** The one main action: opens the quote form, with the product filled in when there is one. */
export function QuoteButton({ item, className = '', children }: QuoteButtonProps) {
  return (
    <Link
      href={item ? `/quote?item=${encodeURIComponent(item)}` : '/quote'}
      prefetch={false}
      className={`relative inline-flex h-12 items-center justify-center rounded-button bg-plum font-semibold whitespace-nowrap text-white hover:bg-plum-deep active:bg-plum-deep ${className}`}
    >
      Request a quote
      {children}
    </Link>
  )
}
