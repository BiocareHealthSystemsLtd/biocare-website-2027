import { expect, test } from 'vitest'

import { emailSubject, whatsappMessage } from '../../lib/enquiry/message'
import { formatReference, nairobiYear } from '../../lib/enquiry/reference'
import { enquirySchema, type Enquiry } from '../../lib/enquiry/schema'

const contact = {
  name: 'Test Buyer',
  phone: '0712 345 678',
  email: '',
  facility: 'Test Hospital',
  county: 'Nakuru',
  message: '',
  consent: true,
}
const quote = {
  type: 'quote',
  ...contact,
  items: [
    { name: 'Dymind DH36', quantity: 1 },
    { name: 'Diluent 20 L', quantity: 4 },
  ],
  role: '',
  timeline: 'Within a month',
  budget: '',
  tenderReference: '',
}
const service = {
  type: 'service',
  ...contact,
  message: 'Error E12 on start',
  machine: 'Dymind DH36',
  serialNumber: '',
  urgency: 'down',
}
const parse = (input: unknown): Enquiry => enquirySchema.parse(input)
const errors = (input: unknown) =>
  enquirySchema.safeParse(input).error?.issues.map(({ path }) => path.join('.')) ?? []

test('the WhatsApp message carries the reference, every item and the contact details', () => {
  expect(whatsappMessage(parse(quote), 'BHS-2027-0142')).toBe(
    [
      'Hello Biocare, please send me a quote.',
      '',
      'Reference: BHS-2027-0142',
      'Items:',
      '- 1 x Dymind DH36',
      '- 4 x Diluent 20 L',
      'When needed: Within a month',
      '',
      'Name: Test Buyer',
      'Facility: Test Hospital, Nakuru',
      'Phone: 0712 345 678',
    ].join('\n'),
  )
})

test('email subjects let Gmail filters label quotes, service and urgent requests', () => {
  expect(emailSubject(parse(quote), 'BHS-2027-0142')).toBe(
    '[Quote] Dymind DH36 and 1 more – Test Hospital, Nakuru – BHS-2027-0142',
  )
  expect(emailSubject(parse(service), 'BHS-2027-0143')).toMatch(/^\[Urgent\] \[Service\] Dymind DH36/)
})

test('line breaks cannot be smuggled into the email subject', () => {
  const subject = emailSubject(parse({ ...quote, facility: 'A\r\nBcc: x@example.com' }), 'R')
  expect(subject).not.toMatch(/[\r\n]/)
})

test('missing or wrong details are refused', () => {
  expect(errors({ ...quote, consent: false })).toEqual(['consent'])
  expect(errors({ ...quote, items: [] })).toEqual(['items'])
  expect(errors({ ...quote, name: '   ', phone: 'call me' })).toEqual(['name', 'phone'])
  expect(errors({ ...quote, email: 'not-an-email' })).toEqual(['email'])
  expect(errors({ ...quote, county: 'Atlantis' })).toEqual(['county'])
  expect(errors({ ...service, message: '', urgency: 'whenever' })).toEqual(['message', 'urgency'])
})

test('references follow the Nairobi year', () => {
  expect(formatReference(2027, 142)).toBe('BHS-2027-0142')
  expect(nairobiYear(new Date('2026-12-31T21:30:00Z'))).toBe(2027)
})
