import type { Metadata } from 'next'
import Image from 'next/image'

import { Container } from '@/components/Container'
import { PageIntro } from '@/components/PageIntro'
import { ProductGrid } from '@/components/ProductGrid'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { brandPath, loaded } from '@/lib/catalogue/format'
import { getBrand, getBrands, getProductsByBrand } from '@/lib/catalogue/queries'
import { movedOrNotFound } from '@/lib/redirects'
import { pageMetadata, shorten } from '@/lib/seo/metadata'
import type { Media } from '@/payload-types'

type Props = { params: Promise<{ brand: string }> }

export async function generateStaticParams() {
  const brands = await getBrands()
  return brands.map(({ slug }) => ({ brand: slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const brand = await getBrand((await params).brand)
  if (!brand) return {}
  const products = await getProductsByBrand(brand.id)
  return pageMetadata({
    title: brand.seo?.title || `${brand.name} equipment in Kenya | Biocare`,
    description:
      brand.seo?.description ||
      shorten(
        brand.intro ||
          `${brand.name} equipment supplied, installed and serviced in Kenya by Biocare Health Systems, Nairobi.`,
      ),
    path: brandPath(brand),
    image: loaded<Media>(brand.seo?.image)?.url ?? undefined,
    noindex: products.length === 0,
  })
}

export default async function BrandPage({ params }: Props) {
  const { brand: slug } = await params
  const brand = await getBrand(slug)
  if (!brand) return movedOrNotFound(`/brands/${slug}`)
  const products = await getProductsByBrand(brand.id)
  const logo = loaded<Media>(brand.logo)

  return (
    <Container className="py-6 md:py-8">
      <PageIntro
        trail={[
          { label: 'Equipment', href: '/equipment' },
          { label: brand.name, href: brandPath(brand) },
        ]}
        title={`${brand.name} equipment in Kenya`}
        intro={brand.intro}
      >
        {brand.authorised ? (
          <p className="mt-3 font-medium">Biocare is an authorised {brand.name} distributor.</p>
        ) : null}
        {logo?.url && logo.width && logo.height ? (
          <Image
            src={logo.url}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            sizes="200px"
            className="mt-4 h-12 w-auto"
          />
        ) : null}
      </PageIntro>
      {products.length ? (
        <ProductGrid products={products} heading="h2" />
      ) : (
        <div className="flex flex-col items-start gap-4">
          <p>We are adding our {brand.name} models to this page. Tell us which one you need.</p>
          <WhatsAppButton message={`Hello Biocare, I am looking for this ${brand.name} model: `} />
        </div>
      )}
    </Container>
  )
}
