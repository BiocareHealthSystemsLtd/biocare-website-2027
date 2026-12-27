import { slugify } from '@/lib/slug'

type Spec = { label: string; value: string }
type SpecGroup = { title: string; rows: Spec[] }
type StockStatus = 'in-stock' | 'on-order' | 'discontinued'

/** One line of the product sheet, checked and ready to save. Empty cells are left out. */
export type ProductRow = {
  status: 'draft' | 'published'
  slug: string
  brand?: string
  category: string
  photos: string[]
  brochure?: string
  oldAddress?: string
  consumables: string[]
  specGroups?: SpecGroup[]
  fields: {
    name: string
    model?: string
    productType?: string
    summary?: string
    stockStatus?: StockStatus
    leadTime?: string
    keySpecs?: Spec[]
    bestFor?: string
    included?: string
    warranty?: string
    installation?: string
    showPrice?: boolean
    priceFrom?: number
    seo?: { title?: string; description?: string }
  }
}

export type RowResult = { row: ProductRow; problems: [] } | { row: null; problems: string[] }

const lines = (cell: string) =>
  cell
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

const yes = (cell: string) => /^(yes|y|true|1)$/i.test(cell)

/** Drops empty values, so an empty cell never wipes what staff typed in the admin. */
const filled = <T extends object>(values: T) =>
  Object.fromEntries(
    Object.entries(values).filter(([, value]) => value !== '' && value !== undefined),
  ) as T

function readSpec(line: string, column: string, problems: string[]): Spec[] {
  const colon = line.indexOf(':')
  const label = line.slice(0, colon).trim()
  const value = line.slice(colon + 1).trim()
  if (colon > 0 && label && value) return [{ label, value }]
  problems.push(`${column}: write "${line}" as "Name: value"`)
  return []
}

/** "# Performance" starts a group; the lines below it are "Throughput: 60 samples per hour". */
function readSpecGroups(cell: string, problems: string[]): SpecGroup[] {
  const groups: SpecGroup[] = []
  for (const line of lines(cell)) {
    if (line.startsWith('#')) {
      groups.push({ title: line.replace(/^#+\s*/, ''), rows: [] })
      continue
    }
    if (!groups.length) groups.push({ title: 'Specifications', rows: [] })
    groups[groups.length - 1].rows.push(...readSpec(line, 'specifications', problems))
  }
  return groups.filter(({ rows }) => rows.length)
}

/** Checks one line of the sheet. Lines with an empty status are not ready and give null. */
export function readProductRow(cells: Record<string, string>): RowResult | null {
  const cell = (name: string) => cells[name] ?? ''
  const status = cell('status').toLowerCase()
  if (!status) return null

  const problems: string[] = []
  if (status !== 'draft' && status !== 'publish') problems.push('status: write draft or publish')
  const name = cell('name')
  if (!name) problems.push('name: is empty')
  if (!cell('category')) problems.push('category: is empty')

  const stock = slugify(cell('stock'))
  if (stock && !['in-stock', 'on-order', 'discontinued'].includes(stock)) {
    problems.push('stock: write in stock, on order or discontinued')
  }

  const priceText = cell('price from')
  const priceFrom = priceText ? Number(priceText.replace(/ksh|kes|[,\s]/gi, '')) : undefined
  if (priceFrom !== undefined && !(priceFrom > 0)) problems.push('price from: write only the number')
  const showPrice = cell('show price')
  if (yes(showPrice) && !priceFrom) problems.push('show price: needs a price from')

  const keySpecs = lines(cell('key specs')).flatMap((line) => readSpec(line, 'key specs', problems))
  if (keySpecs.length > 3) problems.push('key specs: three at most')
  const specGroups = readSpecGroups(cell('specifications'), problems)

  if (cell('google title').length > 70) problems.push('google title: 70 characters at most')
  if (cell('google description').length > 170) {
    problems.push('google description: 170 characters at most')
  }
  if (status === 'publish') {
    if (cell('summary').length < 40) problems.push('summary: write at least one full sentence')
    if (!stock) problems.push('stock: is empty')
  }
  if (problems.length) return { row: null, problems }

  const seo = filled({ title: cell('google title'), description: cell('google description') })
  return {
    problems: [],
    row: {
      status: status === 'publish' ? 'published' : 'draft',
      slug: slugify(name),
      brand: cell('brand') || undefined,
      category: slugify(cell('category')),
      photos: cell('photos')
        .split(/[;\n]/)
        .map((photo) => photo.trim())
        .filter(Boolean),
      brochure: cell('brochure') || undefined,
      consumables: cell('consumables')
        .split(/[;\n]/)
        .map((range) => slugify(range))
        .filter(Boolean),
      oldAddress: cell('old address').replace(/^.*[?&]product=/, '') || undefined,
      specGroups: specGroups.length ? specGroups : undefined,
      fields: filled({
        name,
        model: cell('model'),
        productType: cell('type'),
        summary: cell('summary'),
        stockStatus: (stock || undefined) as StockStatus | undefined,
        leadTime: cell('lead time'),
        keySpecs: keySpecs.length ? keySpecs : undefined,
        bestFor: cell('best for'),
        included: cell('included'),
        warranty: cell('warranty'),
        installation: cell('installation'),
        showPrice: showPrice ? yes(showPrice) : undefined,
        priceFrom,
        seo: Object.keys(seo).length ? seo : undefined,
      }),
    },
  }
}
