import { cache } from 'react'

import { connect } from '@/lib/connect'
import type { Company, Page, Post, Solution } from '@/payload-types'

const published = { _status: { equals: 'published' } } as const

export const getSolutions = cache(async (): Promise<Solution[]> => {
  const payload = await connect()
  if (!payload) return []
  const { docs } = await payload.find({
    collection: 'solutions',
    where: published,
    sort: 'title',
    pagination: false,
    depth: 2,
  })
  return docs
})

export const getSolution = cache(
  async (slug: string): Promise<Solution | null> =>
    (await getSolutions()).find((solution) => solution.slug === slug) ?? null,
)

export const getPosts = cache(async (): Promise<Post[]> => {
  const payload = await connect()
  if (!payload) return []
  const { docs } = await payload.find({
    collection: 'posts',
    where: published,
    sort: '-publishedOn',
    pagination: false,
    depth: 2,
  })
  return docs
})

export const getPost = cache(
  async (slug: string): Promise<Post | null> =>
    (await getPosts()).find((post) => post.slug === slug) ?? null,
)

export const getPage = cache(async (slug: string): Promise<Page | null> => {
  const payload = await connect()
  if (!payload) return null
  const { docs } = await payload.find({
    collection: 'pages',
    where: { and: [published, { slug: { equals: slug } }] },
    limit: 1,
    depth: 1,
  })
  return docs[0] ?? null
})

export const getCompany = cache(async (): Promise<Partial<Company>> => {
  const payload = await connect()
  return payload ? payload.findGlobal({ slug: 'company', depth: 1 }) : {}
})
