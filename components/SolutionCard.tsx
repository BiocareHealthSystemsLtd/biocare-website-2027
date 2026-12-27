import Link from 'next/link'

import type { Solution } from '@/payload-types'

/** A package or department on lists. The whole card is not a link, so its text can be selected. */
export function SolutionCard({ solution }: { solution: Solution }) {
  const { title, slug, summary, suits, contents } = solution
  return (
    <article className="flex h-full flex-col rounded-card border border-rule p-5">
      <h3 className="text-h3 font-semibold">
        <Link href={`/solutions/${slug}`} className="inline-flex min-h-11 items-center hover:underline">
          {title}
        </Link>
      </h3>
      {suits ? <p className="mt-1 text-label text-slate">{suits}</p> : null}
      <p className="mt-3">{summary}</p>
      <Link
        href={`/solutions/${slug}`}
        className="mt-auto inline-flex min-h-11 items-center pt-3 font-medium text-blue underline"
      >
        {contents?.length ? `See the ${contents.length} items` : 'See the equipment'}
        <span className="sr-only"> in {title}</span>
      </Link>
    </article>
  )
}
