import Image from 'next/image'
import Link from 'next/link'

import { categoryPath, type CategoryGroup } from '@/lib/catalogue/format'
import { departmentScenes } from '@/lib/photos'

/** Categories under their department headings. */
type CategoryListProps = { groups: CategoryGroup[]; heading?: 'h2' | 'h3'; photos?: boolean }

export function CategoryList({ groups, heading: Heading = 'h2', photos }: CategoryListProps) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map(({ label, department, categories }) => (
        <section key={label} className={photos ? '' : 'border-t border-rule pt-4'}>
          {photos && department ? (
            <Image
              src={departmentScenes[department].src}
              alt=""
              width={800}
              height={450}
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw"
              className="mb-4 aspect-video w-full rounded-card object-cover"
            />
          ) : null}
          <Heading className="mb-2 text-h3 font-semibold">{label}</Heading>
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={categoryPath(category)}
                  className="inline-flex min-h-11 items-center font-medium text-blue hover:underline"
                >
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
