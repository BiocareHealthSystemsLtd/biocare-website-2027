import type { Metadata } from 'next'
import Image from 'next/image'

import { Container } from '@/components/Container'
import { PageBanner } from '@/components/PageBanner'
import { ProductGrid } from '@/components/ProductGrid'
import { QuoteButton } from '@/components/QuoteButton'
import { RichContent } from '@/components/RichContent'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { loaded, loadedList } from '@/lib/catalogue/format'
import { getSolution, getSolutions } from '@/lib/content/queries'
import { movedOrNotFound } from '@/lib/redirects'
import { sceneForSlug } from '@/lib/photos'
import { pageMetadata, shorten } from '@/lib/seo/metadata'
import type { Media, Product, Solution } from '@/payload-types'

type Props = { params: Promise<{ slug: string }> }
type Level = NonNullable<Solution['equipment']>[number]['level']

const levelLabels: Record<Level, string> = {
  'level-2': 'Dispensary (level 2)',
  'level-3': 'Health centre (level 3)',
  'level-4': 'Level 4 hospital',
  'level-5': 'Level 5 hospital',
}

export async function generateStaticParams() {
  return (await getSolutions()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solution = await getSolution((await params).slug)
  if (!solution) return {}
  return pageMetadata({
    title: solution.seo?.title || `${solution.title} in Kenya | Biocare`,
    description: solution.seo?.description || shorten(solution.summary),
    path: `/solutions/${solution.slug}`,
    image: loaded<Media>(solution.seo?.image)?.url ?? loaded<Media>(solution.photo)?.url ?? undefined,
  })
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params
  const solution = await getSolution(slug)
  if (!solution) return movedOrNotFound(`/solutions/${slug}`)
  const { title, summary, suits, contents, included, body } = solution
  const photo = loaded<Media>(solution.photo)
  const levels = (solution.equipment ?? [])
    .map(({ level, products }) => ({
      level,
      products: loadedList<Product>(products).filter(({ _status }) => _status === 'published'),
    }))
    .filter(({ products }) => products.length > 0)

  return (
    <>
      <PageBanner
        trail={[
          { label: 'Solutions', href: '/solutions' },
          { label: title, href: `/solutions/${solution.slug}` },
        ]}
        title={title}
        intro={summary}
        photo={sceneForSlug(solution.slug)}
      >
        {suits ? <p className="mt-3">Suits: {suits}</p> : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <QuoteButton item={title} className="px-6" />
          <WhatsAppButton message={`Hello Biocare, I am asking about the ${title}.`} />
        </div>
      </PageBanner>
      <Container className="pb-8 md:pb-12">
        <div className="flex flex-col gap-12">
          {photo?.url && photo.width && photo.height ? (
            <Image
              src={photo.url}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              priority
              sizes="(min-width: 768px) 720px, 100vw"
              className="h-auto w-full max-w-[720px] rounded-card"
            />
          ) : null}
          {contents?.length ? (
            <section className="max-w-3xl">
              <h2 className="mb-4 text-h2 font-semibold">What is in the package</h2>
              <ul className="border-b border-rule">
                {contents.map(({ id, name }) => (
                  <li key={id ?? name} className="border-t border-rule py-3">
                    {name}
                  </li>
                ))}
              </ul>
              {included ? (
                <p className="mt-4">
                  <span className="font-semibold">Also included:</span> {included}
                </p>
              ) : null}
              <p className="mt-4">
                You can change any item. Tell us what to add or leave out when you ask for the quote.
              </p>
            </section>
          ) : null}
          {levels.map(({ level, products }) => (
            <section key={level}>
              <h2 className="mb-4 text-h2 font-semibold">{levelLabels[level]}</h2>
              <ProductGrid products={products} heading="h3" />
            </section>
          ))}
          {body ? <RichContent data={body} /> : null}
        </div>
      </Container>
    </>
  )
}
