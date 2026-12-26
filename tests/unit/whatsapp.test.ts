import { expect, test } from 'vitest'

import { whatsappLink } from '../../lib/enquiry/whatsapp'

test('builds a wa.me link with the message safely encoded', () => {
  expect(whatsappLink('Quote for DH36 & reagents', '+254 723 835776')).toBe(
    'https://wa.me/254723835776?text=Quote%20for%20DH36%20%26%20reagents',
  )
})
