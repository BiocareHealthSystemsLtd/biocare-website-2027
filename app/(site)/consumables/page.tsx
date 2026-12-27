import { CategoryList } from '@/components/CategoryList'
import { Container } from '@/components/Container'
import { PageBanner } from '@/components/PageBanner'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { groupByDepartment } from '@/lib/catalogue/format'
import { getListedCategories } from '@/lib/catalogue/queries'
import { scenes } from '@/lib/photos'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({
  title: 'Laboratory reagents and medical consumables in Kenya | Biocare',
  description:
    'Reagents, blood collection tubes, test kits and disposables from Biocare in Nairobi, listed by range with codes, pack sizes and compatible machines.',
  path: '/consumables',
})

export default async function ConsumablesPage() {
  const ranges = await getListedCategories('consumables')
  return (
    <>
      <PageBanner
        trail={[{ label: 'Consumables', href: '/consumables' }]}
        title="Consumables"
        intro="Reagents, tubes, test kits and disposables, listed by range with pack sizes and the machines they fit."
        photo={scenes.tubes}
      />
      <Container className="pb-8 md:pb-12">
        {ranges.length ? (
          <CategoryList groups={groupByDepartment(ranges)} />
        ) : (
          <div className="flex flex-col items-start gap-4">
            <p>We are adding our ranges to this page. Tell us what you use and we will quote.</p>
            <WhatsAppButton message="Hello Biocare, I need these consumables: " />
          </div>
        )}
      </Container>
    </>
  )
}
