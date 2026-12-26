import type { Metadata } from 'next'

import { Container } from '@/components/Container'
import { FilteredProducts } from '@/components/FilteredProducts'
import { PageIntro } from '@/components/PageIntro'
import { ProductCard } from '@/components/ProductCard'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { categoryPath, loaded } from '@/lib/catalogue/format'
import { getCategories, getCategory, getProductsInCategory } from '@/lib/catalogue/queries'
import { movedOrNotFound } from '@/lib/redirects'
import { pageMetadata, shorten } from '@/lib/seo/metadata'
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
      shorten(
        category.intro ||
          `${category.title} supplied, installed and serviced in Kenya by Biocare Health Systems, Nairobi.`,
      ),
    path: categoryPath(category),
    image: loaded(category.seo?.image)?.url ?? undefined,
    noindex: products.length === 0,
  })
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params
  const category = await getCategory('equipment', slug)
  if (!category) return movedOrNotFound(`/equipment/${slug}`)
  const products = await getProductsInCategory(category.id)

  return (
    <Container className="py-6 md:py-8">
      <PageIntro
        trail={[
          { label: 'Equipment', href: '/equipment' },
          { label: category.title, href: categoryPath(category) },
        ]}
        title={category.title}
        intro={category.intro}
      />
      {products.length ? (
        <FilteredProducts
          items={products.map((product) => ({
            id: product.id,
            brand: loaded<Brand>(product.brand)?.name ?? null,
            type: product.productType || null,
            inStock: product.stockStatus === 'in-stock',
            card: <ProductCard product={product} heading="h2" />,
          }))}
        />
      ) : (
        <div className="flex flex-col items-start gap-4">
          <p>
            We are adding our models to this page. Tell us what you need and we will send options
            and a quote.
          </p>
          <WhatsAppButton
            message={`Hello Biocare, I am looking for ${category.title.toLowerCase()}. I need: `}
          />
        </div>
      )}
    </Container>
  )
}
