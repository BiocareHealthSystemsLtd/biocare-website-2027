import type { Metadata } from 'next'
import Link from 'next/link'
import { permanentRedirect } from 'next/navigation'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { ProductGrid } from '@/components/ProductGrid'
import { ProductPhotos } from '@/components/ProductPhotos'
import { QuoteButton } from '@/components/QuoteButton'
import { AddToQuoteList } from '@/components/QuoteList'
import { SpecTable } from '@/components/SpecTable'
import { StockBadge } from '@/components/StockBadge'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import {
  brandPath,
  categoryPath,
  loaded,
  loadedList,
  priceText,
  productPath,
  productPhotos,
} from '@/lib/catalogue/format'
import { getAllProducts, getProduct, getRelatedProducts } from '@/lib/catalogue/queries'
import { movedOrNotFound } from '@/lib/redirects'
import { productJsonLd } from '@/lib/seo/json-ld'
import { describe, pageMetadata, siteUrl } from '@/lib/seo/metadata'
import type { Brand, Category, Media } from '@/payload-types'

type Props = { params: Promise<{ category: string; product: string }> }

export async function generateStaticParams() {
  const products = await getAllProducts()
  return products.flatMap((product) => {
    const category = loaded<Category>(product.category)
    return category ? { category: category.slug, product: product.slug } : []
  })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).product)
  const path = product && productPath(product)
  if (!product || !path) return {}
  const short = `${product.name} in Kenya | Biocare`
  const long = `${product.name}, ${product.productType} in Kenya | Biocare`
  return pageMetadata({
    title: product.seo?.title || (product.productType && long.length <= 70 ? long : short),
    description: product.seo?.description || describe(product.summary, 'Ask Biocare in Nairobi for a quote.'),
    path,
    image: loaded<Media>(product.seo?.image)?.url ?? productPhotos(product)[0]?.url,
  })
}

const linkClass = 'font-medium text-blue hover:underline'

export default async function ProductPage({ params }: Props) {
  const { category: categorySlug, product: productSlug } = await params
  const product = await getProduct(productSlug)
  const category = loaded<Category>(product?.category)
  if (!product || !category) return movedOrNotFound(`/equipment/${categorySlug}/${productSlug}`)

  const path = `${categoryPath(category)}/${product.slug}`
  // The product moved to another category: send the old address on for good.
  if (category.slug !== categorySlug) permanentRedirect(path)

  const brand = loaded<Brand>(product.brand)
  const photos = productPhotos(product)
  const price = priceText(product)
  const brochure = loaded<Media>(product.brochure)
  const reagents = loadedList<Category>(product.reagents)
  const related = await getRelatedProducts(product)
  const specGroups = (product.specGroups ?? []).flatMap(({ title, rows }) =>
    rows?.length ? { title, rows } : [],
  )
  const service = [
    { label: 'Warranty', value: product.warranty },
    { label: 'Installation and training', value: product.installation },
    { label: 'Best for', value: product.bestFor },
    { label: 'What is included', value: product.included },
  ].filter(({ value }) => value)

  return (
    <Container className="py-6 md:py-8">
      <JsonLd
        data={productJsonLd({
          name: product.name,
          model: product.model,
          summary: product.summary,
          path,
          brand: brand?.name,
          category: category.title,
          images: photos.map(({ url }) => url),
          stockStatus: product.stockStatus,
          showPrice: product.showPrice,
          priceFrom: product.priceFrom,
        })}
      />
      <Breadcrumbs
        trail={[
          { label: 'Equipment', href: '/equipment' },
          { label: category.title, href: categoryPath(category) },
          { label: product.name, href: path },
        ]}
      />

      <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductPhotos photos={photos} />
        <div className="flex flex-col items-start gap-4">
          <div>
            <h1 className="text-h1 font-bold">{product.name}</h1>
            {product.productType ? (
              <p className="mt-1 text-lead text-slate">{product.productType}</p>
            ) : null}
          </div>
          {brand ? (
            <p className="text-label">
              {brand.authorised ? 'Authorised distributor of ' : 'Made by '}
              <Link href={brandPath(brand)} className={linkClass}>
                {brand.name}
              </Link>
            </p>
          ) : null}
          <StockBadge product={product} />
          {product.keySpecs?.length ? (
            <dl className="tabular grid w-full auto-cols-fr grid-flow-col divide-x divide-rule rounded-card border border-rule">
              {product.keySpecs.map(({ label, value }) => (
                <div key={label} className="flex flex-col-reverse justify-end p-3">
                  <dt className="text-small text-slate">{label}</dt>
                  <dd className="font-display text-h3 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <p className="max-w-[65ch]">{product.summary}</p>
          {price ? <p className="font-display text-h3 font-semibold">{price}</p> : null}
          <div className="flex w-full flex-col gap-3 sm:flex-row">
            <QuoteButton item={product.name} className="px-6" />
            <WhatsAppButton
              message={`Hello Biocare, I am asking about the ${product.name}: ${siteUrl}${path}`}
            />
          </div>
          <div>
            <AddToQuoteList name={product.name} />
            <Link
              href={`/service?machine=${encodeURIComponent(product.name)}`}
              className={`inline-flex min-h-11 items-center ${linkClass}`}
            >
              Own this machine? Request a service visit
            </Link>
          </div>
        </div>
      </div>

      <section className="mt-12 max-w-4xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 className="text-h2 font-semibold">Specifications</h2>
          {brochure?.url ? (
            <a
              href={brochure.url}
              className="inline-flex min-h-11 items-center rounded-button border-[1.5px] border-blue px-5 font-semibold text-blue hover:bg-steel"
            >
              Download brochure (PDF)
            </a>
          ) : null}
        </div>
        {product.specsChecked && product.specCheckedBy && product.specCheckedOn ? (
          <SpecTable
            title={`Specifications of the ${product.name}`}
            groups={specGroups}
            checkedBy={product.specCheckedBy}
            checkedOn={product.specCheckedOn}
          />
        ) : (
          <p>
            Our engineers are checking the full specifications against the manufacturer’s datasheet.
            Ask us on WhatsApp if you need them now.
          </p>
        )}
      </section>

      {service.length > 0 && (
        <section className="mt-12 max-w-4xl">
          <h2 className="mb-4 text-h2 font-semibold">Buying and service</h2>
          <dl className="border-t border-rule">
            {service.map(({ label, value }) => (
              <div
                key={label}
                className="grid gap-x-6 border-b border-rule py-3 sm:grid-cols-[220px_1fr]"
              >
                <dt className="text-label font-medium text-slate">{label}</dt>
                <dd className="whitespace-pre-line">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {reagents.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-2 text-h2 font-semibold">Consumables for the {product.name}</h2>
          <ul>
            {reagents.map((range) => (
              <li key={range.id}>
                <Link
                  href={categoryPath(range)}
                  className={`inline-flex min-h-11 items-center ${linkClass}`}
                >
                  {range.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-h2 font-semibold">Related equipment</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </Container>
  )
}
