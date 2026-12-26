import type { MetadataRoute } from 'next'

import { brandPath, categoryPath, loaded, productPath } from '@/lib/catalogue/format'
import { getAllProducts, getBrands, getListedCategories } from '@/lib/catalogue/queries'
import { getPage, getPosts, getSolutions } from '@/lib/content/queries'
import { siteUrl } from '@/lib/seo/metadata'
import type { Brand } from '@/payload-types'

export const revalidate = 300

const fixedPages = ['/', '/equipment', '/consumables', '/solutions', '/service', '/about', '/contact', '/quote', '/insights']

/** Every page Google should know. Pages with nothing on them yet are left out. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [equipment, ranges, products, brands, solutions, posts, privacy, terms] = await Promise.all([
    getListedCategories('equipment'),
    getListedCategories('consumables'),
    getAllProducts(),
    getBrands(),
    getSolutions(),
    getPosts(),
    getPage('privacy'),
    getPage('terms'),
  ])
  const brandsWithProducts = new Set(products.map(({ brand }) => loaded<Brand>(brand)?.id))
  const entry = (path: string, updatedAt?: string) => ({
    url: `${siteUrl}${path === '/' ? '' : path}`,
    ...(updatedAt ? { lastModified: updatedAt } : {}),
  })
  return [
    ...fixedPages.map((path) => entry(path)),
    ...[...equipment, ...ranges].map((category) => entry(categoryPath(category), category.updatedAt)),
    ...products.flatMap((product) => {
      const path = productPath(product)
      return path ? entry(path, product.updatedAt) : []
    }),
    ...brands
      .filter(({ id }) => brandsWithProducts.has(id))
      .map((brand) => entry(brandPath(brand), brand.updatedAt)),
    ...solutions.map(({ slug, updatedAt }) => entry(`/solutions/${slug}`, updatedAt)),
    ...posts.map(({ slug, updatedAt }) => entry(`/insights/${slug}`, updatedAt)),
    ...[privacy, terms].flatMap((page) => (page ? entry(`/${page.slug}`, page.updatedAt) : [])),
  ]
}
