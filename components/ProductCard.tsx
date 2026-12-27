import Image from 'next/image'
import Link from 'next/link'

import { loaded, priceText, productPath, productPhotos } from '@/lib/catalogue/format'
import { siteUrl } from '@/lib/seo/metadata'
import type { Brand, Product } from '@/payload-types'
import { StockBadge } from './StockBadge'
import { WhatsAppButton } from './WhatsAppButton'

type ProductCardProps = { product: Product; heading?: 'h2' | 'h3' }

export function ProductCard({ product, heading: Heading = 'h3' }: ProductCardProps) {
  const path = productPath(product)
  if (!path) return null
  const photo = productPhotos(product)[0]
  const price = priceText(product)
  const details = [loaded<Brand>(product.brand)?.name, product.productType].filter(Boolean)

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-card border border-rule hover:border-blue">
      <div className="relative flex aspect-4/3 items-center justify-center bg-steel">
        {photo ? (
          <Image
            src={photo.url}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 92vw"
            className="object-contain p-4 mix-blend-multiply"
          />
        ) : (
          <p className="text-label text-slate">Photo to follow</p>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-small text-slate">{details.join(', ')}</p>
        <Heading className="text-h3 font-bold">
          <Link href={path} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </Heading>
        {product.keySpecs?.length ? (
          <ul className="tabular text-label">
            {product.keySpecs.map(({ label, value }) => (
              <li key={label}>
                <span className="text-slate">{label}:</span> {value}
              </li>
            ))}
          </ul>
        ) : null}
        <StockBadge product={product} />
        {price ? <p className="font-display font-semibold">{price}</p> : null}
        <WhatsAppButton
          message={`Hello Biocare, I am asking about the ${product.name}: ${siteUrl}${path}`}
          about={product.name}
          className="relative mt-auto"
        />
      </div>
    </article>
  )
}
