import { Container } from '@/components/Container'
import { ServiceForm } from '@/components/forms/ServiceForm'
import { NoScriptContact } from '@/components/NoScriptContact'
import { PageBanner } from '@/components/PageBanner'
import { getSettings } from '@/lib/get-settings'
import { scenes } from '@/lib/photos'
import { pageMetadata } from '@/lib/seo/metadata'
import { telLink } from '@/lib/site-settings'

export const metadata = pageMetadata({
  title: 'Medical equipment service and repair in Kenya | Biocare',
  description:
    'Request a service visit, repair or calibration for laboratory and hospital equipment from Biocare biomedical engineers in Nairobi.',
  path: '/service',
})

const services = [
  {
    title: 'Repair',
    text: 'We find the fault, tell you the cost of parts, and repair the machine at your facility or in our Ngara workshop.',
  },
  {
    title: 'Calibration and preventive maintenance',
    text: 'We check, clean and calibrate your equipment on a schedule, with a service agreement if you want one.',
  },
  {
    title: 'Installation and training',
    text: 'We assemble and test equipment on site, then train the people who will use it.',
  },
  {
    title: 'Reagents and spare parts',
    text: 'We keep reagents and common parts in Nairobi. Send us the machine model and what you need.',
  },
]

export default async function ServicePage() {
  const { salesPhone } = await getSettings()
  return (
    <>
      <PageBanner
        trail={[{ label: 'Service', href: '/service' }]}
        title="Request a service visit"
        intro="Tell us about the machine and the problem, and our biomedical engineers will get back to you."
        photo={scenes.microscopes}
      >
        <p className="mt-3">
          Machine down? Call{' '}
          <a
            href={telLink(salesPhone)}
            className="tabular font-semibold whitespace-nowrap underline"
          >
            {salesPhone}
          </a>{' '}
          as well as sending this form.
        </p>
      </PageBanner>
      <Container className="pb-8 md:pb-12">
        <div className="max-w-3xl">
          <NoScriptContact />
          <ServiceForm />
          <section className="mt-12">
            <h2 className="mb-4 text-h2 font-semibold">What our engineers do</h2>
            <ul className="border-b border-rule">
              {services.map(({ title, text }) => (
                <li key={title} className="border-t border-rule py-4">
                  <h3 className="text-h3 font-semibold">{title}</h3>
                  <p className="mt-1">{text}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
    </>
  )
}
