import Link from 'next/link'

import { CategoryList } from '@/components/CategoryList'
import { Container } from '@/components/Container'
import { PageBanner } from '@/components/PageBanner'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { brandPath, groupByDepartment } from '@/lib/catalogue/format'
import { getBrands, getListedCategories } from '@/lib/catalogue/queries'
import { scenes } from '@/lib/photos'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata = pageMetadata({
  title: 'Medical and laboratory equipment in Kenya | Biocare',
  description:
    'Laboratory, imaging, theatre, ICU, maternity and dental equipment from Biocare in Nairobi, with installation, training and service by our own engineers.',
  path: '/equipment',
})

export default async function EquipmentPage() {
  const [categories, brands] = await Promise.all([getListedCategories('equipment'), getBrands()])
  return (
    <>
      <PageBanner
        trail={[{ label: 'Equipment', href: '/equipment' }]}
        title="Equipment"
        intro="Machines and furniture for laboratories, theatres, wards and clinics, installed and serviced by our own engineers."
        photo={scenes.theatre}
      />
      <Container className="pb-8 md:pb-12">
        {categories.length ? (
          <CategoryList groups={groupByDepartment(categories)} photos />
        ) : (
          <div className="flex flex-col items-start gap-4">
            <p>We are adding our equipment to this page. Tell us what you need and we will quote.</p>
            <WhatsAppButton message="Hello Biocare, I am looking for this equipment: " />
          </div>
        )}
        {brands.length > 0 && (
          <section className="mt-12 border-t border-rule pt-4">
            <h2 className="mb-2 text-h3 font-semibold">Brands</h2>
            <ul className="flex flex-wrap gap-x-8">
              {brands.map((brand) => (
                <li key={brand.id}>
                  <Link
                    href={brandPath(brand)}
                    className="inline-flex min-h-11 items-center font-medium text-blue hover:underline"
                  >
                    {brand.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>
    </>
  )
}
