import config from '@payload-config'
import { sql } from '@payloadcms/db-postgres'
import { getPayload } from 'payload'

import type { Category, Product } from '@/payload-types'
import { getProductsById } from './queries'

export type SearchResults = { products: Product[]; categories: Category[] }

const nothing: SearchResults = { products: [], categories: [] }

/**
 * Finds products, categories and consumable items. Three ways to match, best first: the letters and
 * digits of a model number whatever the spacing ("dh 36"), whole words, then close spellings.
 */
export async function searchCatalogue(input: string): Promise<SearchResults> {
  const query = input.trim().toLowerCase().slice(0, 100)
  const letters = query.replace(/[^a-z0-9]/g, '')
  if (letters.length < 2 || !process.env.DATABASE_URI) return nothing

  const payload = await getPayload({ config })
  const contains = `%${letters}%`

  const [products, categories] = await Promise.all([
    payload.db.drizzle.execute(sql`
      WITH items AS (
        SELECT p.id,
          lower(concat_ws(' ', b.name, p.name, p.model)) AS title,
          regexp_replace(lower(p.model), '[^a-z0-9]', '', 'g') AS model,
          lower(concat_ws(' ', p.product_type, c.title)) AS kind,
          to_tsvector('english', concat_ws(' ', b.name, p.name, p.model, p.product_type, c.title, p.summary)) AS words
        FROM products p
        LEFT JOIN brands b ON b.id = p.brand_id
        LEFT JOIN categories c ON c.id = p.category_id
        WHERE p._status = 'published'
      ), scored AS (
        SELECT id, title,
          (model = ${letters})::int * 4 AS exact_model,
          (regexp_replace(title, '[^a-z0-9]', '', 'g') LIKE ${contains})::int * 3 AS in_title,
          word_similarity(${query}, title) AS title_close,
          word_similarity(${query}, kind) AS kind_close,
          (words @@ websearch_to_tsquery('english', ${query}))::int AS has_words
        FROM items
      )
      SELECT id FROM scored
      WHERE in_title > 0 OR has_words > 0 OR title_close > 0.45 OR kind_close > 0.5
      ORDER BY exact_model + in_title + has_words + 2 * title_close + kind_close DESC, title
      LIMIT 40
    `),
    payload.db.drizzle.execute(sql`
      WITH ranges AS (
        SELECT c.id, lower(c.title) AS title,
          lower(concat_ws(' ', c.title, string_agg(concat_ws(' ', i.name, i.code), ' '))) AS content
        FROM categories c
        LEFT JOIN categories_items i ON i._parent_id = c.id
        GROUP BY c.id
      )
      SELECT id FROM ranges
      WHERE regexp_replace(content, '[^a-z0-9]', '', 'g') LIKE ${contains}
        OR word_similarity(${query}, content) > 0.5
      ORDER BY word_similarity(${query}, title) DESC, title
      LIMIT 8
    `),
  ])

  const ids = (rows: Record<string, unknown>[]) => rows.map(({ id }) => Number(id))
  const categoryIds = ids(categories.rows)
  const [foundProducts, foundCategories] = await Promise.all([
    getProductsById(ids(products.rows)),
    categoryIds.length
      ? payload.find({
          collection: 'categories',
          where: { id: { in: categoryIds } },
          pagination: false,
          depth: 0,
        })
      : null,
  ])

  return {
    products: foundProducts,
    categories: categoryIds.flatMap(
      (id) => foundCategories?.docs.find((category) => category.id === id) ?? [],
    ),
  }
}
