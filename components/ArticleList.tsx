import Image from 'next/image'
import Link from 'next/link'

import { loaded, longDate } from '@/lib/catalogue/format'
import { sceneForSlug } from '@/lib/photos'
import type { Media, Post } from '@/payload-types'

export function ArticleList({ posts, heading: Heading }: { posts: Post[]; heading: 'h2' | 'h3' }) {
  return (
    <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {posts.map(({ id, slug, title, summary, author, publishedOn, photo }) => (
        <li key={id}>
          <Image
            src={loaded<Media>(photo)?.url ?? sceneForSlug(slug).src}
            alt=""
            width={800}
            height={450}
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 46vw, 92vw"
            className="mb-4 aspect-video w-full rounded-card object-cover"
          />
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
