import type { Department } from '@/lib/photos'
import type { Brand, Category, Media, Product } from '@/payload-types'
import { makerPhotos } from './maker-photos'

/** Relationships arrive as a record or, when not loaded, only an id. */
export function loaded<T extends object>(value: number | T | null | undefined): T | null {
  return value && typeof value === 'object' ? value : null
}

export function loadedList<T extends object>(values: (number | T)[] | null | undefined): T[] {
  return (values ?? []).flatMap((value) => loaded(value) ?? [])
}

export const categoryPath = ({ slug, type }: Pick<Category, 'slug' | 'type'>) =>
  type === 'consumables' ? `/consumables/${slug}` : `/equipment/${slug}`

export const brandPath = ({ slug }: Pick<Brand, 'slug'>) => `/brands/${slug}`

export function productPath(product: Pick<Product, 'slug' | 'category'>): string | null {
  const category = loaded(product.category)
  return category ? `/equipment/${category.slug}/${product.slug}` : null
}

type StockInfo = Pick<Product, 'stockStatus' | 'leadTime' | 'replacement'>

export function stockText({ stockStatus, leadTime, replacement }: StockInfo): string {
  if (stockStatus === 'in-stock') return 'In stock, Nairobi'
  if (stockStatus === 'on-order') return leadTime ? `On order, ${leadTime}` : 'On order'
  const newer = loaded(replacement)
  return newer ? `Discontinued, replaced by ${newer.name}` : 'Discontinued'
}

export function priceText({
  showPrice,
  priceFrom,
}: Pick<Product, 'showPrice' | 'priceFrom'>): string | null {
  return showPrice && priceFrom ? `From KSh ${priceFrom.toLocaleString('en-KE')}` : null
}

export const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Africa/Nairobi',
  })

export type Photo = { url: string; alt: string }

/** Our own photos from the admin. Until there are any, the manufacturer's photo of that model. */
export function productPhotos({
  photos,
  slug,
  name,
}: Pick<Product, 'photos' | 'slug' | 'name'>): Photo[] {
  const own = loadedList<Media>(photos).flatMap(({ url, alt }) => (url ? { url, alt } : []))
  if (own.length || !makerPhotos.has(slug)) return own
  return [{ url: `/photos/products/${slug}.webp`, alt: `${name}, front view` }]
}

export const departments: { value: Department; label: string }[] = [
  { value: 'laboratory', label: 'Laboratory' },
  { value: 'imaging', label: 'Imaging' },
  { value: 'theatre-icu', label: 'Theatre and ICU' },
  { value: 'maternity', label: 'Maternity' },
  { value: 'furniture', label: 'Furniture' },
  { value: 'dental', label: 'Dental' },
]

export type CategoryGroup = { label: string; department?: Department; categories: Category[] }

/** Categories under their menu heading, in menu order; those without one go last. */
export function groupByDepartment(categories: Category[]): CategoryGroup[] {
  return [
    ...departments.map(({ value, label }) => ({
      label,
      department: value,
      categories: categories.filter(({ department }) => department === value),
    })),
    { label: 'Other', categories: categories.filter(({ department }) => !department) },
  ].filter(({ categories }) => categories.length > 0)
}
