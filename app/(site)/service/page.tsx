import { Container } from '@/components/Container'
import { ServiceForm } from '@/components/forms/ServiceForm'
import { NoScriptContact } from '@/components/NoScriptContact'
import { PageIntro } from '@/components/PageIntro'
import { getSettings } from '@/lib/get-settings'
import { pageMetadata } from '@/lib/seo/metadata'
import { telLink } from '@/lib/site-settings'

export const metadata = pageMetadata({
  title: 'Medical equipment service and repair in Kenya | Biocare',
  description:
    'Request a service visit, repair or calibration for laboratory and hospital equipment from Biocare biomedical engineers in Nairobi.',
  path: '/service',
})

export default async function ServicePage() {
  const { salesPhone } = await getSettings()
  return (
    <Container className="py-6 md:py-8">
      <div className="max-w-3xl">
        <PageIntro
          trail={[{ label: 'Service', href: '/service' }]}
          title="Request a service visit"
          intro="Tell us about the machine and the problem, and our biomedical engineers will get back to you."
        >
          <p className="mt-3">
            Machine down? Call{' '}
            <a
              href={telLink(salesPhone)}
              className="tabular font-semibold whitespace-nowrap text-blue underline"
            >
              {salesPhone}
            </a>{' '}
            as well as sending this form.
          </p>
        </PageIntro>
        <NoScriptContact />
        <ServiceForm />
      </div>
    </Container>
  )
}
