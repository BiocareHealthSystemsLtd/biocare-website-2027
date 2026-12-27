import type { Metadata } from 'next'
import Link from 'next/link'

import { Container } from '@/components/Container'
import { PageBanner } from '@/components/PageBanner'
import { ItemList } from '@/components/ItemList'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { categoryPath, loaded, loadedList, productPath } from '@/lib/catalogue/format'
import { getCategories, getCategory } from '@/lib/catalogue/queries'
import { movedOrNotFound } from '@/lib/redirects'
import { departmentScenes } from '@/lib/photos'
import { describe, pageMetadata, siteUrl } from '@/lib/seo/metadata'
import type { Product } from '@/payload-types'

type Props = { params: Promise<{ range: string }> }

export async function generateStaticParams() {
  const ranges = await getCategories('consumables')
  return ranges.map(({ slug }) => ({ range: slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const range = await getCategory('consumables', (await params).range)
  if (!range) return {}
  return pageMetadata({
    title: range.seo?.title || `${range.title} in Kenya | Biocare`,
    description:
      range.seo?.description ||
      describe(
        range.intro || `${range.title} for hospitals, clinics and laboratories.`,
        'Supplied across Kenya by Biocare, Nairobi.',
      ),
    path: categoryPath(range),
    image: loaded(range.seo?.image)?.url ?? undefined,
    noindex: !range.items?.length,
  })
}

export default async function RangePage({ params }: Props) {
  const { range: slug } = await params
  const range = await getCategory('consumables', slug)
  if (!range) return movedOrNotFound(`/consumables/${slug}`)
  const items = (range.items ?? []).map((item) => ({
    ...item,
    machines: loadedList<Product>(item.compatibleWith).filter(
      ({ _status }) => _status === 'published',
    ),
  }))
  const hasCodes = items.some(({ code }) => code)
  const hasPacks = items.some(({ packSize }) => packSize)
  const hasMachines = items.some(({ machines }) => machines.length)
  const hasDetails = hasCodes || hasPacks || hasMachines
  const cell = 'px-4 py-3 align-top'

  return (
    <>
      <PageBanner
        trail={[
          { label: 'Consumables', href: '/consumables' },
          { label: range.title, href: categoryPath(range) },
        ]}
        title={`${range.title} in Kenya`}
        intro={range.intro}
        photo={range.department ? departmentScenes[range.department] : null}
      />
      <Container className="pb-8 md:pb-12">
        {items.length > 0 && !hasDetails && (
          <div className="mb-8">
            <ItemList items={items} />
          </div>
        )}
        {hasDetails && (
          <div
            role="region"
            aria-label={`Items in ${range.title}`}
            tabIndex={0}
            className="mb-8 overflow-x-auto rounded-card border border-rule"
          >
            <table className="tabular w-full border-collapse text-left">
              <thead>
                <tr className="text-label text-indigo">
                  <th scope="col" className={cell}>
                    Item
                  </th>
                  {hasCodes && (
                    <th scope="col" className={cell}>
                      Code
                    </th>
                  )}
                  {hasPacks && (
                    <th scope="col" className={cell}>
                      Pack size
                    </th>
                  )}
                  {hasMachines && (
                    <th scope="col" className={cell}>
                      Fits
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="odd:bg-steel">
                    <th scope="row" className={`${cell} font-medium`}>
                      {item.name}
                    </th>
                    {hasCodes && <td className={`${cell} whitespace-nowrap`}>{item.code}</td>}
                    {hasPacks && <td className={cell}>{item.packSize}</td>}
                    {hasMachines && (
                      <td className={cell}>
                        {item.machines.map((machine) => {
                          const path = productPath(machine)
                          return (
                            <span key={machine.id} className="mr-3 whitespace-nowrap">
                              {path ? (
                                <Link href={path} className="text-blue underline">
                                  {machine.name}
                                </Link>
                              ) : (
                                machine.name
                              )}
                            </span>
                          )
                        })}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="flex flex-col items-start gap-4">
          <p>
            {items.length
              ? 'Send us the item names and quantities and we will quote.'
              : 'We are adding the items in this range. Tell us what you use and we will quote.'}
          </p>
          <WhatsAppButton
            message={`Hello Biocare, I need these from ${range.title} (${siteUrl}${categoryPath(range)}): `}
          />
        </div>
      </Container>
    </>
  )
}
