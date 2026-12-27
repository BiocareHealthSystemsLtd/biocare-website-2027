import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { BuyingSteps } from '@/components/BuyingSteps'
import { Container } from '@/components/Container'
import { PageBanner } from '@/components/PageBanner'
import { ShowroomDetails } from '@/components/ShowroomDetails'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { brandPath, loaded, longDate } from '@/lib/catalogue/format'
import { getBrands } from '@/lib/catalogue/queries'
import { getCompany } from '@/lib/content/queries'
import { getSettings } from '@/lib/get-settings'
import { scenes } from '@/lib/photos'
import { pageMetadata } from '@/lib/seo/metadata'
import type { Media } from '@/payload-types'

export const metadata = pageMetadata({
  title: 'About Biocare Health Systems, medical equipment supplier, Nairobi',
  description:
    'Biocare Health Systems Limited has supplied, installed and serviced laboratory and hospital equipment in Kenya since 2014, from Ngara, Nairobi.',
  path: '/about',
})

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 text-h2 font-semibold">{title}</h2>
      {children}
    </section>
  )
}

export default async function AboutPage() {
  const [{ licences, team, clients }, brands, settings] = await Promise.all([
    getCompany(),
    getBrands(),
    getSettings(),
  ])
  const authorised = brands.filter((brand) => brand.authorised)

  return (
    <>
      <PageBanner
        trail={[{ label: 'About Biocare', href: '/about' }]}
        title="About Biocare"
        intro="Biocare Health Systems Limited has supplied laboratory, hospital and theatre equipment in Kenya since 2014."
        photo={scenes.nairobi}
      />
      <Container className="pb-8 md:pb-12">
        <div className="flex flex-col gap-12">
          <div className="flex max-w-[65ch] flex-col gap-4">
            <p>
              We started Biocare because selling a machine is only half of the job. Someone also has to
              install it properly, calibrate it, train the people who use it, and have the spare part
              when it stops. So we do all of that ourselves.
            </p>
            <p>
              Our showroom, workshop and stores are together on Chambers Road in Ngara, Nairobi. From
              there our own biomedical engineers test equipment before it leaves, and we deliver to all
              47 counties.
            </p>
            <p>
              We work with county and referral hospitals, private clinics, mission hospitals, maternity
              homes and medical laboratories.
            </p>
          </div>

          <Section title="How we work">
            <BuyingSteps />
          </Section>

          {authorised.length > 0 && (
            <Section title="Brands we are authorised to supply">
              <ul className="flex flex-wrap gap-x-8">
                {authorised.map((brand) => (
                  <li key={brand.id}>
                    <Link
                      href={brandPath(brand)}
                      className="inline-flex min-h-11 items-center font-medium text-blue underline"
                    >
                      {brand.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          <Section title="Licences and company documents">
            {licences?.length ? (
              <ul className="mb-6 max-w-3xl border-b border-rule">
                {licences.map(({ id, name, number, validUntil, file }) => {
                  const pdf = loaded<Media>(file)
                  return (
                    <li
                      key={id ?? number}
                      className="flex flex-wrap items-center gap-x-6 border-t border-rule py-3"
                    >
                      <p className="mr-auto">
                        <span className="font-semibold">{name}</span>, no.{' '}
                        <span className="tabular">{number}</span>
                        {validUntil ? `, valid to ${longDate(validUntil)}` : null}
                      </p>
                      {pdf?.url ? (
                        <a
                          href={pdf.url}
                          className="inline-flex min-h-11 items-center font-medium text-blue underline"
                        >
                          View PDF<span className="sr-only"> of {name}</span>
                        </a>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            ) : null}
            <div className="flex flex-col items-start gap-4">
              <p className="max-w-[65ch]">
                Preparing a tender? Tell us which company documents you need and we will send them to
                you.
              </p>
              <WhatsAppButton
                message="Hello Biocare, I need company documents for a tender: "
                about="company documents"
              />
            </div>
          </Section>

          {team?.length ? (
            <Section title="Our team">
              <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
                {team.map(({ id, name, role, photo }) => {
                  const picture = loaded<Media>(photo)
                  return (
                    <li key={id ?? name}>
                      {picture?.url ? (
                        <Image
                          src={picture.url}
                          alt={picture.alt}
                          width={400}
                          height={500}
                          sizes="(min-width: 768px) 25vw, 50vw"
                          className="mb-3 aspect-[4/5] w-full rounded-card bg-steel object-cover"
                        />
                      ) : null}
                      <p className="font-semibold">{name}</p>
                      <p className="text-label text-slate">{role}</p>
                    </li>
                  )
                })}
              </ul>
            </Section>
          ) : null}

          {clients?.length ? (
            <Section title="Some of the facilities we have equipped">
              <ul className="max-w-3xl border-b border-rule">
                {clients.map(({ id, name, county, supplied }) => (
                  <li key={id ?? name} className="border-t border-rule py-3">
                    <span className="font-semibold">{name}</span>
                    {county ? `, ${county}` : null}
                    {supplied ? <span className="block text-slate">{supplied}</span> : null}
                  </li>
                ))}
              </ul>
            </Section>
          ) : null}

          <Section title="Visit us">
            <div className="max-w-3xl">
              <ShowroomDetails settings={settings} />
            </div>
          </Section>
        </div>
      </Container>
    </>
  )
}
