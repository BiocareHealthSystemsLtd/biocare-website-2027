import { TextPage, textPageMetadata } from '@/components/TextPage'

export const generateMetadata = () => textPageMetadata('privacy')

export default function PrivacyPage() {
  return <TextPage slug="privacy" />
}
