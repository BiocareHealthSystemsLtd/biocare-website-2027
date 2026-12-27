import type { Where } from 'payload'
import { cache } from 'react'

import { connect } from '@/lib/connect'
import type { Brand, Category, Product } from '@/payload-types'
import { loaded } from './format'

const published: Where = { _status: { equals: 'published' } }

async function findProducts(where: Where, limit = 0): Promise<Product[]> {
  const payload = await connect()
  if (!payload) return []
  const { docs } = await payload.find({
    collection: 'products',
    where: { and: [published, where] },
    sort: 'name',
    limit,
    pagination: false,
    depth: 1,
  })
  return docs
}

export const getCategories = cache(async (type: Category['type']): Promise<Category[]> => {
  const payload = await connect()
  if (!payload) return []
  const { docs } = await payload.find({
    collection: 'categories',
    where: { type: { equals: type } },
    sort: 'title',
    pagination: false,
    depth: 1,
  })
  return docs
})

/** Categories with something to show, for menus and lists. Empty ones still have a page. */
export const getListedCategories = cache(async (type: Category['type']): Promise<Category[]> => {
  const categories = await getCategories(type)
  if (type === 'consumables') return categories.filter(({ items }) => items?.length)
  const products = await getAllProducts()
  const used = new Set(products.map(({ category }) => loaded(category)?.id))
  return categories.filter(({ id, items }) => used.has(id) || items?.length)
})

export const getCategory = cache(
  async (type: Category['type'], slug: string): Promise<Category | null> => {
    const payload = await connect()
    if (!payload) return null
    const { docs } = await payload.find({
      collection: 'categories',
      where: { and: [{ type: { equals: type } }, { slug: { equals: slug } }] },
      limit: 1,
      depth: 2,
    })
    return docs[0] ?? null
  },
)

export const getBrands = cache(async (): Promise<Brand[]> => {
  const payload = await connect()
  if (!payload) return []
  const { docs } = await payload.find({
    collection: 'brands',
    sort: 'name',
    pagination: false,
    depth: 1,
  })
  return docs
})

export const getBrand = cache(async (slug: string): Promise<Brand | null> => {
  const brands = await getBrands()
  return brands.find((brand) => brand.slug === slug) ?? null
})

export const getAllProducts = cache(() => findProducts({}))

export const getProductsInCategory = cache((id: number) => findProducts({ category: { equals: id } }))

export const getProductsByBrand = cache((id: number) => findProducts({ brand: { equals: id } }))

export const getProduct = cache(async (slug: string): Promise<Product | null> => {
  const payload = await connect()
  if (!payload) return null
  const { docs } = await payload.find({
    collection: 'products',
    where: { and: [published, { slug: { equals: slug } }] },
    limit: 1,
    depth: 1,
  })
  return docs[0] ?? null
})

/** Products in the order of the given ids, for search results and hand-picked lists. */
export async function getProductsById(ids: number[]): Promise<Product[]> {
  if (!ids.length) return []
  const products = await findProducts({ id: { in: ids } })
  return ids.flatMap((id) => products.find((product) => product.id === id) ?? [])
}

/** The related products staff picked, or others from the same category. */
export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const picked = (product.relatedProducts ?? []).map((item) =>
    typeof item === 'object' ? item.id : item,
  )
  if (picked.length) return (await getProductsById(picked)).slice(0, limit)

  const category = loaded(product.category)
  if (!category) return []
  const others = await getProductsInCategory(category.id)
  return others.filter(({ id }) => id !== product.id).slice(0, limit)
}
