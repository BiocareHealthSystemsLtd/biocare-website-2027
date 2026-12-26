import { notFound } from 'next/navigation'

import { longDate } from '@/lib/catalogue/format'
import { getPage } from '@/lib/content/queries'
import { pageMetadata } from '@/lib/seo/metadata'
import { Container } from './Container'
import { PageIntro } from './PageIntro'
import { RichContent } from './RichContent'

/** Title and description for a text page written in the admin under Pages. */
export async function textPageMetadata(slug: string) {
  const page = await getPage(slug)
  if (!page) return {}
  return pageMetadata({
    title: page.seo?.title || `${page.title} | Biocare Health Systems`,
    description: page.seo?.description || `${page.title} of Biocare Health Systems Limited, Nairobi.`,
    path: `/${slug}`,
  })
}

export async function TextPage({ slug }: { slug: string }) {
  const page = await getPage(slug)
  if (!page) notFound()
  return (
    <Container className="py-6 md:py-8">
      <PageIntro trail={[{ label: page.title, href: `/${slug}` }]} title={page.title}>
        <p className="mt-3 text-label text-slate">Last changed on {longDate(page.updatedAt)}</p>
      </PageIntro>
      <RichContent data={page.body} />
    </Container>
  )
}
