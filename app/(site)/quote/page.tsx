import { Container } from '@/components/Container'
import { QuoteForm } from '@/components/forms/QuoteForm'
import { NoScriptContact } from '@/components/NoScriptContact'
import { PageIntro } from '@/components/PageIntro'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({
  title: 'Request a quote for medical or laboratory equipment | Biocare',
  description:
    'Tell Biocare what your hospital, clinic or laboratory needs and get a written quote from our Nairobi sales team within one working day.',
  path: '/quote',
})

export default function QuotePage() {
  return (
    <Container className="py-6 md:py-8">
      <div className="max-w-3xl">
        <PageIntro
          trail={[{ label: 'Request a quote', href: '/quote' }]}
          title="Request a quote"
          intro="List what you need and we reply within one working day. No payment is taken on this site."
        />
        <NoScriptContact />
        <QuoteForm />
      </div>
    </Container>
  )
}
