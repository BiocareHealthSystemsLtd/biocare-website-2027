import { Container } from '@/components/Container'
import { SpecTable } from '@/components/SpecTable'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({
  title: 'Medical and laboratory equipment suppliers in Kenya | Biocare',
  description:
    'Biocare Health Systems supplies, installs and services laboratory, hospital and theatre equipment from its Ngara showroom in Nairobi.',
  path: '/',
})

export default function HomePage() {
  return (
    <Container className="flex flex-col gap-12 py-12 md:py-16">
      <h1 className="max-w-[22ch] text-h1 font-bold md:text-display">
        Laboratory, hospital and theatre equipment, installed and serviced by our own engineers
      </h1>
      <SpecTable
        title="Specifications: Dymind DH36"
        rows={[{ label: 'Throughput', value: '60 samples per hour' }]}
        signOff="Sample row to check the design. Not yet signed off by a Biocare engineer."
      />
    </Container>
  )
}
