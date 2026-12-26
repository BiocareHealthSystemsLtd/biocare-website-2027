import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

import { consumableRanges, equipmentCategories } from '../../content/categories'
import { parseCsv } from '../../lib/import/csv'
import { readProductRow } from '../../lib/import/product-row'
import { slugify } from '../../lib/slug'

const good = {
  status: 'publish',
  name: 'Dymind DH36',
  brand: 'Dymind',
  category: 'Hematology analyzers',
  summary: 'A 3-part analyzer for clinics and small labs with up to 60 samples an hour.',
  stock: 'In stock',
  'key specs': 'samples/hr: 60\nsample: 9 µL',
  specifications: '# Performance\nThroughput: 60 samples per hour\n# Operation\nDisplay: 10.4 inch',
  photos: 'dh36-front.jpg; dh36-side.jpg',
  'old address': 'dymind-dh36',
}

test('reads quoted cells, line breaks inside cells and the mark Excel puts first', () => {
  const file = '\uFEFFName,Key specs\r\n"Bed, electric","a: 1\nb: 2"\r\n\r\n"12"" stool",\r\n'
  expect(parseCsv(file)).toEqual([
    { name: 'Bed, electric', 'key specs': 'a: 1\nb: 2' },
    { name: '12" stool', 'key specs': '' },
  ])
  expect(parseCsv('name;stock\nBed;in stock')).toEqual([{ name: 'Bed', stock: 'in stock' }])
})

test('turns a sheet line into a product', () => {
  const row = readProductRow(good)?.row
  expect(row).toMatchObject({
    status: 'published',
    slug: 'dymind-dh36',
    category: 'hematology-analyzers',
    photos: ['dh36-front.jpg', 'dh36-side.jpg'],
    fields: { stockStatus: 'in-stock', keySpecs: [{ label: 'samples/hr', value: '60' }, { value: '9 µL' }] },
  })
  expect(row?.specGroups?.map(({ title }) => title)).toEqual(['Performance', 'Operation'])
})

test('an empty cell is left out, so it cannot wipe text in the admin', () => {
  const fields = readProductRow({ ...good, warranty: '', 'show price': '' })?.row?.fields
  expect(fields).not.toHaveProperty('warranty')
  expect(fields).not.toHaveProperty('showPrice')
})

test('lines without a status are skipped and mistakes are explained', () => {
  expect(readProductRow({ ...good, status: '' })).toBeNull()
  const problems = (change: object) => readProductRow({ ...good, ...change })?.problems.join()
  expect(problems({ stock: 'maybe' })).toMatch(/^stock/)
  expect(problems({ 'show price': 'yes' })).toMatch(/needs a price/)
  expect(problems({ 'price from': 'call us' })).toMatch(/only the number/)
  expect(problems({ specifications: 'Throughput 60' })).toMatch(/Name: value/)
  expect(problems({ summary: '' })).toMatch(/^summary/)
  expect(readProductRow({ ...good, 'price from': 'KSh 440,000' })?.row?.fields.priceFrom).toBe(440000)
})

test('categories are unique, and each address is what its name suggests', () => {
  const slugs = [...equipmentCategories, ...consumableRanges].map(({ slug }) => slug)
  expect(new Set(slugs).size).toBe(slugs.length)
  expect(slugs.every((slug) => slug === slugify(slug))).toBe(true)
})

test('the redirect map and the product sheet only use categories that exist', () => {
  const pages = ['/equipment', '/consumables', '/solutions', '/service', '/about', '/contact', '/insights']
  const live = new Set([
    ...pages,
    ...equipmentCategories.map(({ slug }) => `/equipment/${slug}`),
    ...consumableRanges.map(({ slug }) => `/consumables/${slug}`),
  ])
  const redirects = parseCsv(readFileSync('docs/redirects.csv', 'utf8'))
  expect(redirects.filter(({ to }) => !live.has(to))).toEqual([])
  expect(new Set(redirects.map(({ from }) => from)).size).toBe(redirects.length)

  const sheet = parseCsv(readFileSync('docs/product-sheet-template.csv', 'utf8'))
  expect(sheet.filter(({ category }) => !live.has(`/equipment/${category}`))).toEqual([])
  const errors = sheet.flatMap((cells) => readProductRow({ ...cells, status: 'draft' })?.problems ?? [])
  expect(errors).toEqual([])
})
