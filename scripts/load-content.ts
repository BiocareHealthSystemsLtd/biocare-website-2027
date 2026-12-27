/**
 * Loads the first texts from content/ into the admin: npm run content:load
 * Safe to run again: anything whose web address already exists is left alone, so staff edits stay.
 * Articles from the old website keep their byline and date and are published. New ones arrive as
 * drafts, because each needs a named Biocare author first. Run import:products before this, so
 * articles can link to their machines.
 */
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import config from '@payload-config'
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { getPayload } from 'payload'

import { brandIntros } from '../content/brands'
import { consumableRanges, equipmentCategories } from '../content/categories'
import { packages } from '../content/packages'
import { parseMarkdown } from '../lib/content/parse-markdown'
import { sendOldAddress } from '../lib/import/old-address'

const payload = await getPayload({ config })
const editorConfig = await editorConfigFactory.default({ config: payload.config })
const context = { skipRefresh: true }

const isNew = async (collection: 'categories' | 'pages' | 'posts' | 'solutions', slug: string) => {
  const where = { slug: { equals: slug } }
  const { docs } = await payload.find({ collection, where, limit: 1, draft: true })
  if (docs.length) console.log(`kept     ${collection}/${slug}`)
  return docs.length === 0
}

const readFolder = (folder: string) =>
  readdirSync(path.resolve('content', folder))
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const { fields, body } = parseMarkdown(readFileSync(path.resolve('content', folder, file), 'utf8'))
      return {
        slug: file.replace(/\.md$/, ''),
        fields,
        title: fields.title,
        summary: fields.summary,
        seo: { title: fields.seoTitle, description: fields.seoDescription },
        body: convertMarkdownToLexical({ editorConfig, markdown: body }),
      }
    })

const categories = [
  ...equipmentCategories.map((item) => ({ ...item, type: 'equipment' as const })),
  ...consumableRanges.map((item) => ({ ...item, type: 'consumables' as const })),
]
for (const data of categories) {
  if (!(await isNew('categories', data.slug))) continue
  const { id } = await payload.create({ collection: 'categories', data, context })
  console.log(`added    categories/${data.slug} (${id})`)
}

const itemsFile = path.resolve('content', 'catalogue-items.json')
const itemLists: Record<string, string[]> = JSON.parse(readFileSync(itemsFile, 'utf8'))
for (const [address, names] of Object.entries(itemLists)) {
  const slug = address.split('/')[2]
  const { docs } = await payload.find({ collection: 'categories', where: { slug: { equals: slug } } })
  if (!docs[0]) throw new Error(`content/catalogue-items.json: ${address} does not exist`)
  if (docs[0].items?.length) continue
  const data = { items: names.map((name) => ({ name })) }
  await payload.update({ collection: 'categories', id: docs[0].id, data, context })
  console.log(`filled   categories/${slug} with ${names.length} items`)
}

for (const [slug, intro] of Object.entries(brandIntros)) {
  const { docs } = await payload.find({ collection: 'brands', where: { slug: { equals: slug } } })
  if (!docs[0] || docs[0].intro) continue
  await payload.update({ collection: 'brands', id: docs[0].id, data: { intro }, context })
  console.log(`filled   brands/${slug}`)
}

for (const { slug, title, seo, body } of readFolder('pages')) {
  if (!(await isNew('pages', slug))) continue
  const data = { slug, title, seo, body, _status: 'published' as const }
  const { id } = await payload.create({ collection: 'pages', data, context })
  console.log(`added    pages/${slug} (${id})`)
}

for (const item of packages) {
  if (!(await isNew('solutions', item.slug))) continue
  const { contents, ...rest } = item
  const { id } = await payload.create({
    collection: 'solutions',
    data: {
      ...rest,
      type: 'package',
      contents: contents.map((name) => ({ name })),
      _status: 'published',
    },
    context,
  })
  console.log(`added    solutions/${item.slug} (${id})`)
}

const list = (text = '') =>
  text
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)

for (const { slug, title, summary, seo, body, fields } of readFolder('articles')) {
  if (!(await isNew('posts', slug))) continue
  const text = { slug, title, summary, seo, body }
  if (!fields.author) {
    const data = { ...text, _status: 'draft' as const }
    const { id } = await payload.create({ collection: 'posts', data, draft: true, context })
    console.log(`added    posts/${slug} (${id}) as a draft`)
    continue
  }
  const { docs: machines } = await payload.find({
    collection: 'products',
    where: { slug: { in: list(fields.products) } },
    pagination: false,
    depth: 0,
  })
  const { id } = await payload.create({
    collection: 'posts',
    data: {
      ...text,
      author: fields.author,
      publishedOn: `${fields.publishedOn}T09:00:00.000Z`,
      relatedProducts: machines.map((machine) => machine.id),
      _status: 'published',
    },
    context,
  })
  for (const old of list(fields.oldAddresses)) await sendOldAddress(payload, old, `/insights/${slug}`)
  console.log(`added    posts/${slug} (${id}) with ${machines.length} machines`)
}

process.exit(0)
