import { siteUrl } from './metadata'

export type Crumb = { label: string; href: string }

const absolute = (path: string) => new URL(path, siteUrl).toString()

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(({ label, href }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: label,
      item: absolute(href),
    })),
  }
}

type ProductInfo = {
  name: string
  model: string
  summary: string
  path: string
  brand: string
  category: string
  images: string[]
  stockStatus: 'in-stock' | 'on-order' | 'discontinued'
  showPrice?: boolean | null
  priceFrom?: number | null
}

const availability = {
  'in-stock': 'https://schema.org/InStock',
  'on-order': 'https://schema.org/BackOrder',
  discontinued: 'https://schema.org/Discontinued',
}

export function productJsonLd(product: ProductInfo) {
  const { showPrice, priceFrom } = product
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    model: product.model,
    description: product.summary,
    url: absolute(product.path),
    category: product.category,
    brand: { '@type': 'Brand', name: product.brand },
    ...(product.images.length ? { image: product.images.map(absolute) } : {}),
    // A price is only ever published when management has switched it on for this product.
    ...(showPrice && priceFrom
      ? {
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'KES',
            lowPrice: priceFrom,
            offerCount: 1,
            availability: availability[product.stockStatus],
          },
        }
      : {}),
  }
}

type ArticleInfo = {
  title: string
  summary: string
  path: string
  author: string
  publishedOn: string
  reviewedOn?: string | null
  image?: string | null
}

export function articleJsonLd(article: ArticleInfo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    url: absolute(article.path),
    author: { '@type': 'Person', name: article.author },
    publisher: { '@type': 'Organization', name: 'Biocare Health Systems Limited', url: siteUrl },
    datePublished: article.publishedOn,
    dateModified: article.reviewedOn || article.publishedOn,
    ...(article.image ? { image: absolute(article.image) } : {}),
  }
}

/** Safe to place inside a script tag, whatever text staff typed in. */
export const serializeJsonLd = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c')
