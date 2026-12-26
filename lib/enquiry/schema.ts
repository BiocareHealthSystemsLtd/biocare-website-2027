import { z } from 'zod'

import { MAX_ITEMS } from './schema-limits'

export const counties = [
  'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo-Marakwet', 'Embu', 'Garissa', 'Homa Bay',
  'Isiolo', 'Kajiado', 'Kakamega', 'Kericho', 'Kiambu', 'Kilifi', 'Kirinyaga', 'Kisii', 'Kisumu',
  'Kitui', 'Kwale', 'Laikipia', 'Lamu', 'Machakos', 'Makueni', 'Mandera', 'Marsabit', 'Meru',
  'Migori', 'Mombasa', "Murang'a", 'Nairobi', 'Nakuru', 'Nandi', 'Narok', 'Nyamira', 'Nyandarua',
  'Nyeri', 'Samburu', 'Siaya', 'Taita-Taveta', 'Tana River', 'Tharaka-Nithi', 'Trans Nzoia',
  'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot', 'Outside Kenya',
] as const

export const urgencies = [
  { value: 'down', label: 'Machine down, we cannot work' },
  { value: 'errors', label: 'Working, but with errors' },
  { value: 'routine', label: 'Routine maintenance or calibration' },
] as const

/** One line of text; line breaks are removed so it is safe in an email subject. */
const line = (max: number) =>
  z
    .string()
    .max(max, `Keep this under ${max} characters.`)
    .transform((value) => value.replace(/\s+/g, ' ').trim())

const required = (message: string, max = 120) => line(max).pipe(z.string().min(1, message))

const phone = line(30).pipe(
  z
    .string()
    .regex(
      /^\+?[\d\s()-]{9,20}$/,
      'Enter a phone number we can reach you on, for example 0712 345 678.',
    ),
)

const contact = {
  name: required('Enter your name.'),
  phone,
  email: z.union([
    z.literal(''),
    z.email('Enter an email address like name@hospital.co.ke, or leave this empty.').max(200),
  ]),
  facility: required('Enter the name of your hospital, clinic or lab.', 160),
  county: z.enum(counties, 'Choose your county.'),
  message: z.string().trim().max(3000, 'Keep this under 3,000 characters.'),
  consent: z.literal(true, 'Tick this box so we may use your details to answer you.'),
}

export const quoteSchema = z.object({
  type: z.literal('quote'),
  ...contact,
  items: z
    .array(
      z.object({
        name: required('Enter the item, or remove this line.', 200),
        quantity: z
          .number('Enter a number.')
          .int('Enter a whole number.')
          .min(1, 'Enter 1 or more.')
          .max(100000, 'Enter a smaller number.'),
      }),
    )
    .min(1, 'Add at least one item.')
    .max(MAX_ITEMS, `Send up to ${MAX_ITEMS} items at a time.`),
  role: line(100),
  timeline: line(100),
  budget: line(100),
  tenderReference: line(100),
})

export const serviceSchema = z.object({
  type: z.literal('service'),
  ...contact,
  message: z
    .string()
    .trim()
    .min(1, 'Describe the problem, including any error code on the screen.')
    .max(3000, 'Keep this under 3,000 characters.'),
  machine: required('Enter the machine and model, for example Dymind DH36.', 200),
  serialNumber: line(100),
  urgency: z.enum(['down', 'errors', 'routine'], 'Choose how urgent this is.'),
})

export const enquirySchema = z.discriminatedUnion('type', [quoteSchema, serviceSchema])

export type QuoteInput = z.input<typeof quoteSchema>
export type ServiceInput = z.input<typeof serviceSchema>
export type Enquiry = z.output<typeof enquirySchema>

/** What the browser sends around the form itself. */
export const envelopeSchema = z.object({
  enquiry: z.unknown(),
  page: z.string().max(300).catch(''),
  turnstileToken: z.string().max(3000).catch(''),
  // Hidden from people; only bots fill it in.
  website: z.string().max(500).catch(''),
})
