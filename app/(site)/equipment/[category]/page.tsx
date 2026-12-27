import type { Metadata } from 'next'

import { Container } from '@/components/Container'
import { FilteredProducts } from '@/components/FilteredProducts'
import { PageBanner } from '@/components/PageBanner'
import { ItemList } from '@/components/ItemList'
import { ProductCard } from '@/components/ProductCard'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { categoryPath, loaded } from '@/lib/catalogue/format'
import { getCategories, getCategory, getProductsInCategory } from '@/lib/catalogue/queries'
import { movedOrNotFound } from '@/lib/redirects'
import { departmentScenes } from '@/lib/photos'
import { describe, pageMetadata } from '@/lib/seo/metadata'
import type { Brand } from '@/payload-types'

type Props = { params: Promise<{ category: string }> }

export async function generateStaticParams() {
  const categories = await getCategories('equipment')
  return categories.map(({ slug }) => ({ category: slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategory('equipment', (await params).category)
  if (!category) return {}
  const products = await getProductsInCategory(category.id)
  return pageMetadata({
    title: category.seo?.title || `${category.title} in Kenya | Biocare`,
    description:
      category.seo?.description ||
      describe(
        category.intro || `${category.title} for hospitals, clinics and laboratories.`,
        'Supplied and serviced in Kenya by Biocare, Nairobi.',
      ),
    path: categoryPath(category),
    image: loaded(category.seo?.image)?.url ?? undefined,
    noindex: products.length === 0 && !category.items?.length,
  })
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params
  const category = await getCategory('equipment', slug)
  if (!category) return movedOrNotFound(`/equipment/${slug}`)
  const products = await getProductsInCategory(category.id)
  const items = category.items ?? []

  return (
    <>
      <PageBanner
        trail={[
          { label: 'Equipment', href: '/equipment' },
          { label: category.title, href: categoryPath(category) },
        ]}
        title={`${category.title} in Kenya`}
        intro={category.intro}
        photo={category.department ? departmentScenes[category.department] : null}
      />
      <Container className="pb-8 md:pb-12">
        {products.length > 0 && (
          <FilteredProducts
            items={products.map((product) => ({
              id: product.id,
              brand: loaded<Brand>(product.brand)?.name ?? null,
              type: product.productType || null,
              inStock: product.stockStatus === 'in-stock',
              card: <ProductCard product={product} heading="h2" />,
            }))}
          />
        )}
        {items.length > 0 && (
          <section className={products.length ? 'mt-12' : ''}>
            <h2 className="mb-4 text-h2 font-semibold">
              {products.length ? 'We also supply' : 'What we supply'}
            </h2>
            <ItemList items={items} />
          </section>
        )}
        {(items.length > 0 || !products.length) && (
          <div className="mt-8 flex flex-col items-start gap-4">
            <p>
              {items.length
                ? 'Tell us which one you need and how many, and we will send options and a quote.'
                : 'We are adding our models to this page. Tell us what you need and we will send options and a quote.'}
            </p>
            <WhatsAppButton
              message={`Hello Biocare, I am looking for ${category.title.toLowerCase()}. I need: `}
            />
          </div>
        )}
      </Container>
    </>
  )
}
