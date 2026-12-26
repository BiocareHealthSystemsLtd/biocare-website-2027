import Link from 'next/link'

import { longDate } from '@/lib/catalogue/format'
import type { Post } from '@/payload-types'

export function ArticleList({ posts, heading: Heading }: { posts: Post[]; heading: 'h2' | 'h3' }) {
  return (
    <ul className="grid gap-x-8 md:grid-cols-2">
      {posts.map(({ id, slug, title, summary, author, publishedOn }) => (
        <li key={id} className="border-t border-rule py-5">
          <Heading className="text-h3 font-semibold">
            <Link href={`/insights/${slug}`} className="hover:underline">
              {title}
            </Link>
          </Heading>
          <p className="mt-2 max-w-[65ch]">{summary}</p>
          <p className="mt-2 text-label text-slate">
            {author}, {longDate(publishedOn)}
          </p>
        </li>
      ))}
    </ul>
  )
}
