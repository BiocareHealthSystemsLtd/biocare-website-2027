/**
 * Adds or updates products from the sheet (docs/product-sheet.md):
 *   npm run import:products -- data/products.csv --check   reports problems, saves nothing
 *   npm run import:products -- data/products.csv
 * The "--" that ends the command in package.json matters: without it Payload drops --check and the
 * import saves for real.
 * Safe to run again. Empty cells leave the admin's text alone, and signed-off specs are never changed.
 */
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import config from '@payload-config'
import { getPayload } from 'payload'

import { parseCsv } from '../lib/import/csv'
import { sendOldAddress } from '../lib/import/old-address'
import { readProductRow, type ProductRow } from '../lib/import/product-row'
import { slugify } from '../lib/slug'

const file = process.argv.find((argument) => argument.endsWith('.csv'))
const checkOnly = process.argv.includes('--check')
if (!file || !existsSync(file)) {
  console.error('Name the sheet, for example: npm run import:products -- data/products.csv')
  process.exit(1)
}

const photoFolder = path.resolve('data', 'photos')
const context = { skipRefresh: true }
const payload = await getPayload({ config })

const { docs: categories } = await payload.find({
  collection: 'categories',
  pagination: false,
  depth: 0,
})
const { docs: brands } = await payload.find({ collection: 'brands', pagination: false, depth: 0 })
const brandIds = new Map(brands.map(({ slug, id }) => [slug, id]))
const idsOf = (type: 'equipment' | 'consumables') =>
  new Map(categories.filter((item) => item.type === type).map(({ slug, id }) => [slug, id]))
const categoryIds = idsOf('equipment')
const rangeIds = idsOf('consumables')

// Check the whole sheet first, so a mistake in line 90 does not leave a half-done import.
const rows: ProductRow[] = []
const problems: string[] = []
const seen = new Map<string, number>()
let notReady = 0
parseCsv(readFileSync(file, 'utf8')).forEach((cells, index) => {
  const line = index + 2
  const result = readProductRow(cells)
  if (!result) {
    notReady++
    return
  }
  const found: string[] = [...result.problems]
  if (result.row) {
    const { row } = result
    if (!categoryIds.has(row.category)) found.push(`category: "${cells.category}" does not exist`)
    if (seen.has(row.slug)) found.push(`name: same as line ${seen.get(row.slug)}`)
    seen.set(row.slug, line)
    for (const range of row.consumables) {
      if (!rangeIds.has(range)) found.push(`consumables: "${range}" does not exist`)
    }
    for (const name of [...row.photos, row.brochure ?? []].flat()) {
      if (!existsSync(path.join(photoFolder, name))) found.push(`${name}: not in data/photos`)
    }
    rows.push(row)
  }
  problems.push(...found.map((problem) => `Product ${line - 1} (${cells.name}): ${problem}`))
})

console.log(`${rows.length} ready, ${notReady} without a status (skipped)`)
const hasFiles = rows.some(({ photos, brochure }) => photos.length || brochure)
if (hasFiles && !process.env.STORAGE_BUCKET) {
  problems.push('Photos need file storage: fill the STORAGE_ variables in .env.local first.')
}
if (problems.length) {
  console.error(problems.join('\n'))
  console.error(`${problems.length} problems. Nothing was saved.`)
  process.exit(1)
}
if (checkOnly) {
  console.log('No problems found. Nothing was saved, because of --check.')
  process.exit(0)
}

async function brandId(name: string): Promise<number> {
  const slug = slugify(name)
  const known = brandIds.get(slug)
  if (known) return known
  // Never marked as authorised here; management ticks that in the admin.
  const { id } = await payload.create({ collection: 'brands', data: { name, slug }, context })
  brandIds.set(slug, id)
  console.log(`new brand     ${name}`)
  return id
}

async function mediaId(filename: string, alt: string): Promise<number> {
  const { docs } = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    limit: 1,
  })
  if (docs[0]) return docs[0].id
  const filePath = path.join(photoFolder, filename)
  const { id } = await payload.create({ collection: 'media', data: { alt }, filePath, context })
  return id
}

for (const row of rows) {
  const { slug, fields, status } = row
  const { docs } = await payload.find({
    collection: 'products',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
    draft: true,
  })
  const existing = docs[0]
  const photos: number[] = []
  for (const [index, photo] of row.photos.entries()) {
    photos.push(await mediaId(photo, `${fields.name}, ${index ? `view ${index + 1}` : 'front view'}`))
  }
  const signed = Boolean(existing?.specsChecked)
  // A product that is already public stays public, even if its line still says draft.
  const published = status === 'published' || existing?._status === 'published'
  const data = {
    ...fields,
    slug,
    category: categoryIds.get(row.category)!,
    ...(row.brand ? { brand: await brandId(row.brand) } : {}),
    ...(photos.length ? { photos } : {}),
    ...(row.consumables.length
      ? { reagents: row.consumables.map((range) => rangeIds.get(range)!) }
      : {}),
    ...(row.brochure ? { brochure: await mediaId(row.brochure, `${fields.name} brochure`) } : {}),
    ...(row.specGroups && !signed ? { specGroups: row.specGroups } : {}),
    _status: published ? ('published' as const) : ('draft' as const),
  }
  // A new product is always created as a draft, so publishing is the second step.
  const id =
    existing?.id ??
    (await payload.create({ collection: 'products', data, draft: true, context })).id
  if (existing || published) {
    await payload.update({ collection: 'products', id, data, draft: !published, context })
  }
  if (published && row.oldAddress) {
    await sendOldAddress(
      payload,
      `/products?product=${row.oldAddress}`,
      `/equipment/${row.category}/${slug}`,
    )
  }
  const note = signed && row.specGroups ? ' (signed specs kept)' : ''
  console.log(`${existing ? 'updated' : 'added  '} ${data._status.padEnd(9)} ${fields.name}${note}`)
}

console.log(`Done: ${rows.length} products. The site shows them within five minutes.`)
process.exit(0)
