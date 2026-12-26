import Image from 'next/image'
import Link from 'next/link'

import { brandPath, categoryPath, groupByDepartment } from '@/lib/catalogue/format'
import { getBrands, getListedCategories } from '@/lib/catalogue/queries'
import { Container } from './Container'
import { EcgLine } from './EcgLine'
import type { MenuGroup } from './EquipmentMenu'
import { DesktopNav, PhoneNav } from './MainNav'
import { QuoteButton } from './QuoteButton'
import { QuoteCount } from './QuoteList'
import { SearchForm } from './SearchForm'

/** Stays in view on scroll while the top bar above it scrolls away. */
export async function SiteHeader() {
  const [categories, brands] = await Promise.all([getListedCategories('equipment'), getBrands()])
  const equipment: MenuGroup[] = groupByDepartment(categories).map((group) => ({
    label: group.label,
    items: group.categories.map((category) => ({
      label: category.title,
      href: categoryPath(category),
    })),
  }))
  if (brands.length) {
    equipment.push({
      label: 'Brands',
      items: brands.map((brand) => ({ label: brand.name, href: brandPath(brand) })),
    })
  }

  return (
    <header className="sticky top-0 z-10 bg-white">
      <Container className="flex items-center gap-2 pt-3 pb-2 md:gap-4 lg:gap-8">
        <Link href="/" className="flex min-h-11 shrink-0 items-center">
          <Image
            src="/brand/biocare-logo.png"
            alt="Biocare Health Systems"
            width={1618}
            height={366}
            sizes="(min-width: 768px) 212px, 160px"
            preload
            className="h-[30px] w-auto min-[400px]:h-9 md:h-12"
          />
        </Link>
        <DesktopNav equipment={equipment} />
        <SearchForm className="ml-auto hidden w-60 xl:flex" />
        <QuoteButton className="ml-auto px-2.5 text-label md:px-5 md:text-body xl:ml-0">
          <QuoteCount />
        </QuoteButton>
        <PhoneNav />
      </Container>
      <EcgLine />
    </header>
  )
}
