/**
 * Loads the first texts from content/ into the admin: npm run content:load
 * Safe to run again: anything whose web address already exists is left alone, so staff edits stay.
 * Articles arrive as drafts, because each one needs a named Biocare author before it is published.
 */
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import config from '@payload-config'
import { convertMarkdownToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { getPayload } from 'payload'

import { consumableRanges, equipmentCategories } from '../content/categories'
import { packages } from '../content/packages'
import { parseMarkdown } from '../lib/content/parse-markdown'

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

for (const { slug, title, summary, seo, body } of readFolder('articles')) {
  if (!(await isNew('posts', slug))) continue
  const data = { slug, title, summary, seo, body, _status: 'draft' as const }
  const { id } = await payload.create({ collection: 'posts', data, draft: true, context })
  console.log(`added    posts/${slug} (${id}) as a draft`)
}

process.exit(0)
