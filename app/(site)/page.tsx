import Link from 'next/link'
import type { ReactNode } from 'react'

import { ArticleList } from '@/components/ArticleList'
import { BuyingSteps } from '@/components/BuyingSteps'
import { CategoryList } from '@/components/CategoryList'
import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { QuoteButton } from '@/components/QuoteButton'
import { ShowroomDetails } from '@/components/ShowroomDetails'
import { SolutionCard } from '@/components/SolutionCard'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { brandPath, groupByDepartment } from '@/lib/catalogue/format'
import { getBrands, getListedCategories } from '@/lib/catalogue/queries'
import { getPosts, getSolutions } from '@/lib/content/queries'
import { getSettings } from '@/lib/get-settings'
import { businessJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({
  title: 'Medical and laboratory equipment suppliers in Kenya | Biocare',
  description:
    'Biocare Health Systems supplies, installs and services laboratory, hospital and theatre equipment from its Ngara showroom in Nairobi.',
  path: '/',
})

const linkClass = 'inline-flex min-h-11 items-center font-medium text-blue underline'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-6 text-h2 font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export default async function HomePage() {
  const [categories, solutions, brands, posts, settings] = await Promise.all([
    getListedCategories('equipment'),
    getSolutions(),
    getBrands(),
    getPosts(),
    getSettings(),
  ])
  const packages = solutions.filter(({ type }) => type === 'package').slice(0, 4)

  return (
    <Container className="flex flex-col gap-16 py-12 md:gap-24 md:py-16">
      <JsonLd data={businessJsonLd(settings)} />
      <div>
        <h1 className="max-w-[22ch] text-h1 font-bold md:text-display">
          Laboratory, hospital and theatre equipment, installed and serviced by our own engineers
        </h1>
        <p className="mt-4 max-w-[60ch] text-lead">
          Biocare has supplied Kenyan hospitals, clinics and laboratories since 2014. Our showroom
          and workshop are in Ngara, Nairobi, and we deliver to all 47 counties.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <QuoteButton className="px-6" />
          <WhatsAppButton message="Hello Biocare, I am looking for this equipment: " />
        </div>
      </div>

      {categories.length > 0 && (
        <Section title="Find equipment">
          <CategoryList groups={groupByDepartment(categories)} heading="h3" />
        </Section>
      )}

      {packages.length > 0 && (
        <Section title="Equip a whole department">
          <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
            {packages.map((solution) => (
              <li key={solution.id}>
                <SolutionCard solution={solution} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="From first question to working machine">
        <BuyingSteps />
      </Section>

      {brands.length > 0 && (
        <Section title="Brands we supply">
          <ul className="flex flex-wrap gap-x-8">
            {brands.map((brand) => (
              <li key={brand.id}>
                <Link href={brandPath(brand)} className={linkClass}>
                  {brand.name}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {posts.length > 0 && (
        <Section title="Buying and care guides">
          <ArticleList posts={posts.slice(0, 4)} heading="h3" />
          <Link href="/insights" className={linkClass}>
            See all guides
          </Link>
        </Section>
      )}

      <Section title="Visit the showroom">
        <div className="max-w-3xl">
          <ShowroomDetails settings={settings} />
        </div>
      </Section>
    </Container>
  )
}
