import { expect, test } from 'vitest'

import { defaultSettings, openingStatus, telLink } from '../../lib/site-settings'
import { slugify } from '../../lib/slug'

test.each([
  ['Friday 7:59 am', '2027-01-15T04:59:00Z', 'opens today at 8:00 am'],
  ['Friday 8:00 am', '2027-01-15T05:00:00Z', 'open today until 5:00 pm'],
  ['Friday 5:00 pm', '2027-01-15T14:00:00Z', 'closed now'],
  ['Saturday 12:59 pm', '2027-01-16T09:59:00Z', 'open today until 1:00 pm'],
  ['Sunday 1:00 am, still Saturday in UTC', '2027-01-16T22:00:00Z', 'closed today'],
])('showroom status on %s in Nairobi', (_, time, expected) => {
  expect(openingStatus(defaultSettings, new Date(time))).toBe(expected)
})

test('phone links use the international form', () => {
  expect(telLink('0723 835776')).toBe('tel:+254723835776')
  expect(telLink('+254 723 835776')).toBe('tel:+254723835776')
})

test('web addresses are lowercase and hyphenated', () => {
  expect(slugify('  Dymind DH36 (3-part) & Réagents ')).toBe('dymind-dh36-3-part-and-reagents')
})
