import { expect, test } from 'vitest'

import { storageEndpoint, storageRegion } from '../../lib/storage/media'

test('the storage address works as Backblaze shows it, without https', () => {
  const address = 'https://s3.eu-central-003.backblazeb2.com'
  expect(storageEndpoint('s3.eu-central-003.backblazeb2.com')).toBe(address)
  expect(storageEndpoint(`${address}/`)).toBe(address)
  expect(storageEndpoint('')).toBe('')
})

test('the region comes from the Backblaze address; other services use "auto"', () => {
  expect(storageRegion('https://s3.eu-central-003.backblazeb2.com')).toBe('eu-central-003')
  expect(storageRegion('https://abc.r2.cloudflarestorage.com')).toBe('auto')
})
