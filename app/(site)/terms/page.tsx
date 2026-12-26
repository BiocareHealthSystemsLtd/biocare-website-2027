import { TextPage, textPageMetadata } from '@/components/TextPage'

export const generateMetadata = () => textPageMetadata('terms')

export default function TermsPage() {
  return <TextPage slug="terms" />
}
