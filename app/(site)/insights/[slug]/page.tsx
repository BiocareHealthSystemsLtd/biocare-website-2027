import type { Metadata } from 'next'
import Image from 'next/image'

import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { PageIntro } from '@/components/PageIntro'
import { ProductGrid } from '@/components/ProductGrid'
import { RichContent } from '@/components/RichContent'
import { loaded, loadedList, longDate } from '@/lib/catalogue/format'
import { getPost, getPosts } from '@/lib/content/queries'
import { articleJsonLd } from '@/lib/seo/json-ld'
import { movedOrNotFound } from '@/lib/redirects'
import { pageMetadata, shorten } from '@/lib/seo/metadata'
import type { Media, Product } from '@/payload-types'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug)
  if (!post) return {}
  return pageMetadata({
    title: post.seo?.title || `${post.title} | Biocare`,
    description: post.seo?.description || shorten(post.summary),
    path: `/insights/${post.slug}`,
    image: loaded<Media>(post.seo?.image)?.url ?? loaded<Media>(post.photo)?.url ?? undefined,
  })
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return movedOrNotFound(`/insights/${slug}`)
  const { title, summary, author, publishedOn, reviewedOn, body } = post
  const path = `/insights/${post.slug}`
  const photo = loaded<Media>(post.photo)
  const products = loadedList<Product>(post.relatedProducts).filter(
    ({ _status }) => _status === 'published',
  )

  return (
    <Container className="py-6 md:py-8">
      <JsonLd
        data={articleJsonLd({
          title,
          summary,
          path,
          author,
          publishedOn,
          reviewedOn,
          image: photo?.url,
        })}
      />
      <article>
        <PageIntro
          trail={[
            { label: 'Articles', href: '/insights' },
            { label: title, href: path },
          ]}
          title={title}
          intro={summary}
        >
          <p className="mt-3 text-label text-slate">
            By {author}, {longDate(publishedOn)}
            {reviewedOn ? `. Reviewed ${longDate(reviewedOn)}` : null}
          </p>
        </PageIntro>
        {photo?.url && photo.width && photo.height ? (
          <Image
            src={photo.url}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            priority
            sizes="(min-width: 768px) 720px, 100vw"
            className="mb-8 h-auto w-full max-w-[720px] rounded-card"
          />
        ) : null}
        <RichContent data={body} />
      </article>
      {products.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-h2 font-semibold">Equipment in this guide</h2>
          <ProductGrid products={products} heading="h3" />
        </section>
      )}
    </Container>
  )
}
