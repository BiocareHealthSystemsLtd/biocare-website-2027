import { urgencies, type Enquiry } from './schema'

const urgencyLabel = (value: string) =>
  urgencies.find((urgency) => urgency.value === value)?.label ?? value

/** The enquiry as plain text, the same in the email and on WhatsApp. */
export function enquiryLines(enquiry: Enquiry, reference: string | null): string[] {
  const field = (label: string, value: string) => (value ? [`${label}: ${value}`] : [])
  const what =
    enquiry.type === 'quote'
      ? [
          'Items:',
          ...enquiry.items.map(({ name, quantity }) => `- ${quantity} x ${name}`),
          ...field('When needed', enquiry.timeline),
          ...field('Budget', enquiry.budget),
          ...field('Tender reference', enquiry.tenderReference),
        ]
      : [
          `Machine: ${enquiry.machine}`,
          ...field('Serial number', enquiry.serialNumber),
          `Urgency: ${urgencyLabel(enquiry.urgency)}`,
        ]

  return [
    ...field('Reference', reference ?? ''),
    ...what,
    '',
    `Name: ${enquiry.name}`,
    ...(enquiry.type === 'quote' ? field('Role', enquiry.role) : []),
    `Facility: ${enquiry.facility}, ${enquiry.county}`,
    `Phone: ${enquiry.phone}`,
    ...field('Email', enquiry.email),
    ...(enquiry.message ? ['', enquiry.message] : []),
  ]
}

export function whatsappMessage(enquiry: Enquiry, reference: string | null): string {
  const opening =
    enquiry.type === 'quote'
      ? 'Hello Biocare, please send me a quote.'
      : 'Hello Biocare, I need a service visit.'
  // Very long links fail on some phones, so a long message is cut; the email has all of it.
  const text = [opening, '', ...enquiryLines(enquiry, reference)].join('\n')
  return text.length > 1500 ? `${text.slice(0, 1500).trimEnd()}…` : text
}

/** "[Quote] Dymind DH36 – St. Mary's Hospital, Nakuru – BHS-2027-0142" */
export function emailSubject(enquiry: Enquiry, reference: string): string {
  const labels =
    enquiry.type === 'quote'
      ? '[Quote]'
      : `${enquiry.urgency === 'down' ? '[Urgent] ' : ''}[Service]`
  const [first, ...others] = enquiry.type === 'quote' ? enquiry.items : [{ name: enquiry.machine }]
  const about = others.length ? `${first.name} and ${others.length} more` : first.name
  return `${labels} ${about} – ${enquiry.facility}, ${enquiry.county} – ${reference}`
}
