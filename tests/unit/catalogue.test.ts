import { expect, test } from 'vitest'

import { matches, noFilters, options } from '../../lib/catalogue/filter'
import { priceText, stockText } from '../../lib/catalogue/format'
import { breadcrumbJsonLd, productJsonLd, serializeJsonLd } from '../../lib/seo/json-ld'
import { shorten } from '../../lib/seo/metadata'

const product = {
  name: 'Test DH36',
  model: 'DH36',
  summary: 'A test product.',
  path: '/equipment/test/test-dh36',
  brand: 'Test',
  category: 'Tests',
  images: ['/api/media/file/a.jpg'],
  stockStatus: 'in-stock' as const,
}

test('a price is never published unless it is switched on', () => {
  expect(priceText({ showPrice: false, priceFrom: 440000 })).toBeNull()
  expect(productJsonLd({ ...product, showPrice: false, priceFrom: 440000 })).not.toHaveProperty(
    'offers',
  )
  expect(priceText({ showPrice: true, priceFrom: 440000 })).toBe('From KSh 440,000')
  expect(productJsonLd({ ...product, showPrice: true, priceFrom: 440000 })).toHaveProperty(
    'offers.lowPrice',
    440000,
  )
})

test('stock status always has words', () => {
  expect(stockText({ stockStatus: 'in-stock' })).toBe('In stock, Nairobi')
  expect(stockText({ stockStatus: 'on-order', leadTime: '3 to 4 weeks' })).toBe(
    'On order, 3 to 4 weeks',
  )
  expect(stockText({ stockStatus: 'discontinued', replacement: 7 })).toBe('Discontinued')
})

test('structured data uses full addresses and cannot break out of its script tag', () => {
  const { itemListElement } = breadcrumbJsonLd([{ label: 'Equipment', href: '/equipment' }])
  expect(itemListElement[0]).toMatchObject({ position: 1, item: expect.stringMatching(/^https?:/) })
  expect(serializeJsonLd({ name: '</script><script>' })).not.toContain('<')
})

test('filters combine: any ticked brand, any ticked type, in stock', () => {
  const item = { brand: 'Dymind', type: '3-part', inStock: false }
  expect(matches(item, noFilters)).toBe(true)
  expect(matches(item, { ...noFilters, brands: ['Dymind', 'Zybio'], types: ['3-part'] })).toBe(true)
  expect(matches(item, { ...noFilters, brands: ['Zybio'] })).toBe(false)
  expect(matches(item, { ...noFilters, inStockOnly: true })).toBe(false)
  expect(options(['Zybio', null, 'Dymind', 'Zybio'])).toEqual(['Dymind', 'Zybio'])
  expect(options(['Dymind', 'Dymind'])).toEqual([])
})

test('long descriptions are cut at a word', () => {
  expect(shorten('One two three four', 12)).toBe('One two…')
  expect(shorten('Short', 12)).toBe('Short')
})
