import Link from 'next/link'

import { categoryPath, type CategoryGroup } from '@/lib/catalogue/format'

/** Categories under their department headings. */
type CategoryListProps = { groups: CategoryGroup[]; heading?: 'h2' | 'h3' }

export function CategoryList({ groups, heading: Heading = 'h2' }: CategoryListProps) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map(({ label, categories }) => (
        <section key={label} className="border-t border-rule pt-4">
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
