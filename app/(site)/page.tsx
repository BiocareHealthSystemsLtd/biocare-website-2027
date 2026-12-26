import { CategoryList } from '@/components/CategoryList'
import { Container } from '@/components/Container'
import { groupByDepartment } from '@/lib/catalogue/format'
import { getCategories } from '@/lib/catalogue/queries'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({
  title: 'Medical and laboratory equipment suppliers in Kenya | Biocare',
  description:
    'Biocare Health Systems supplies, installs and services laboratory, hospital and theatre equipment from its Ngara showroom in Nairobi.',
  path: '/',
})

export default async function HomePage() {
  const categories = await getCategories('equipment')
  return (
    <Container className="flex flex-col gap-12 py-12 md:py-16">
      <h1 className="max-w-[22ch] text-h1 font-bold md:text-display">
        Laboratory, hospital and theatre equipment, installed and serviced by our own engineers
      </h1>
      {categories.length > 0 && <CategoryList groups={groupByDepartment(categories)} />}
    </Container>
  )
}
