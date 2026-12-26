import type { Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { ProductGrid } from '@/components/ProductGrid'
import { SearchForm } from '@/components/SearchForm'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { categoryPath } from '@/lib/catalogue/format'
import { searchCatalogue } from '@/lib/catalogue/search'

export const metadata: Metadata = {
  title: 'Search equipment and consumables | Biocare',
  description: 'Search Biocare equipment, brands, model numbers and consumables.',
  robots: { index: false, follow: true },
}

type Props = { searchParams: Promise<{ q?: string | string[] }> }

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams
  const query = (Array.isArray(q) ? q[0] : q)?.trim().slice(0, 100) ?? ''
  const { products, categories } = await searchCatalogue(query)
  const found = products.length + categories.length > 0

  return (
    <Container className="flex flex-col gap-8 py-8 md:py-10">
      <div>
        <h1 className="mb-4 text-h1 font-bold break-words">
          {query ? `Results for “${query}”` : 'Search equipment and consumables'}
        </h1>
        <SearchForm query={query} className="max-w-xl" />
      </div>

      {categories.length > 0 && (
        <section>
          <h2 className="mb-2 text-h3 font-semibold">Categories</h2>
          <ul className="flex flex-wrap gap-x-8">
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
      )}

      {products.length > 0 && (
        <section>
          <h2 className="mb-4 text-h3 font-semibold">
            {products.length} {products.length === 1 ? 'product' : 'products'}
          </h2>
          <ProductGrid products={products} />
        </section>
      )}

      {query && !found && (
        <div className="flex flex-col items-start gap-4">
          <p className="max-w-[60ch]">
            Nothing on the site matches that yet. We supply more than we list, so ask us and we will
            check for you.
          </p>
          <WhatsAppButton message={`Hello Biocare, do you supply this: ${query}`} />
        </div>
      )}
    </Container>
  )
}
