import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { PageIntro } from '@/components/PageIntro'
import { QuoteButton } from '@/components/QuoteButton'
import { ShowroomDetails } from '@/components/ShowroomDetails'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { getSettings } from '@/lib/get-settings'
import { businessJsonLd } from '@/lib/seo/json-ld'
import { pageMetadata } from '@/lib/seo/metadata'
import { showroomMap } from '@/lib/site-settings'

export const metadata = pageMetadata({
  title: 'Contact Biocare and visit our Ngara showroom, Nairobi',
  description:
    'Phone numbers, WhatsApp, email, opening hours and directions to the Biocare Health Systems showroom on Chambers Road, Ngara, Nairobi.',
  path: '/contact',
})

export default async function ContactPage() {
  const settings = await getSettings()
  return (
    <Container className="py-6 md:py-8">
      <JsonLd data={businessJsonLd(settings)} />
      <PageIntro
        trail={[{ label: 'Contact and showroom', href: '/contact' }]}
        title="Contact and showroom"
        intro="Call, send a WhatsApp message, or come and see the equipment in Ngara."
      >
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <QuoteButton className="px-6" />
          <WhatsAppButton message="Hello Biocare, I have a question." />
        </div>
      </PageIntro>
      <div className="grid gap-8 lg:grid-cols-2">
        <ShowroomDetails settings={settings} />
        <iframe
          src={showroomMap.embed}
          title="Map of the Biocare showroom on Chambers Road, Ngara"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-card border border-rule lg:h-full lg:min-h-96"
        />
      </div>
    </Container>
  )
}
