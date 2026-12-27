/**
 * Loads old addresses into the Redirects list: npm run import:redirects -- docs/redirects.csv
 * Safe to run again: an old address already in the list keeps its new page, because the product
 * import and staff may have pointed it somewhere better.
 */
import { existsSync, readFileSync } from 'node:fs'
import config from '@payload-config'
import { sql } from '@payloadcms/db-postgres'
import { getPayload } from 'payload'

import { categoryPath, productPath } from '../lib/catalogue/format'
import { parseCsv } from '../lib/import/csv'

const file = process.argv.find((argument) => argument.endsWith('.csv'))
if (!file || !existsSync(file)) {
  console.error('Name the file, for example: npm run import:redirects -- docs/redirects.csv')
  process.exit(1)
}

const payload = await getPayload({ config })
const { docs: categories } = await payload.find({
  collection: 'categories',
  pagination: false,
  depth: 0,
})
const published = { _status: { equals: 'published' } }
const [{ docs: products }, { docs: posts }] = await Promise.all([
  payload.find({ collection: 'products', where: published, pagination: false, depth: 1 }),
  payload.find({ collection: 'posts', where: published, pagination: false, depth: 0 }),
])
const pages = ['/equipment', '/consumables', '/solutions', '/service', '/about', '/contact', '/insights', '/quote']
const live = new Set([
  ...pages,
  ...categories.map(categoryPath),
  ...products.map(productPath),
  ...posts.map(({ slug }) => `/insights/${slug}`),
])

const rows = parseCsv(readFileSync(file, 'utf8'))
const missing = [...new Set(rows.map(({ to }) => to))].filter((to) => !live.has(to))
const wrong = rows.filter(({ from }) => !from.startsWith('/'))
if (missing.length || wrong.length) {
  if (missing.length) console.error(`These new pages do not exist:\n${missing.join('\n')}`)
  if (wrong.length) console.error(`${wrong.length} old addresses do not start with /`)
  console.error('Nothing was saved.')
  process.exit(1)
}

// One request per 500 lines: saving 1,600 one by one takes minutes.
let added = 0
for (let start = 0; start < rows.length; start += 500) {
  const values = rows.slice(start, start + 500).map(({ from, to }) => sql`(${from}, ${to})`)
  const result = await payload.db.drizzle.execute(sql`
    INSERT INTO redirects ("from", "to") VALUES ${sql.join(values, sql`, `)}
    ON CONFLICT ("from") DO NOTHING
  `)
  added += result.rowCount ?? 0
}
console.log(`${added} added, ${rows.length - added} already in the list`)
process.exit(0)
