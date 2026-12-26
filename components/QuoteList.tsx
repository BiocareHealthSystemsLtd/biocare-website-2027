'use client'

import Link from 'next/link'

import { addToQuoteList, useQuoteList } from '@/lib/enquiry/quote-list'

/** How many items are waiting on the quote list, on the header button. */
export function QuoteCount() {
  const { length } = useQuoteList()
  if (!length) return null
  return (
    <span className="tabular absolute -top-2 -right-2 flex h-6 min-w-6 items-center justify-center rounded-tag bg-indigo px-1 text-small font-semibold text-white">
      {length}
      <span className="sr-only"> on your list</span>
    </span>
  )
}

/** Collects several products into one quote request. */
export function AddToQuoteList({ name }: { name: string }) {
  const added = useQuoteList().some((item) => item.name === name)
  return (
    <div role="status">
      {added ? (
        <p className="flex min-h-11 items-center">
          On your quote list.&nbsp;
          <Link href="/quote" className="font-medium text-blue underline">
            See the list
          </Link>
        </p>
      ) : (
        <button
          type="button"
          onClick={() => addToQuoteList(name)}
          className="min-h-11 cursor-pointer font-medium text-blue underline"
        >
          Add to a quote for several items
        </button>
      )}
    </div>
  )
}
