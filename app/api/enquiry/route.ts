import config from '@payload-config'
import { getPayload } from 'payload'

import { emailEnquiry } from '@/lib/enquiry/email'
import { whatsappMessage } from '@/lib/enquiry/message'
import type { EnquiryReply } from '@/lib/enquiry/reply'
import { enquirySchema, envelopeSchema, type Enquiry } from '@/lib/enquiry/schema'
import { passesTurnstile, tooManyRequests } from '@/lib/enquiry/spam'
import { whatsappLink } from '@/lib/enquiry/whatsapp'

export const maxDuration = 30

const reply = (body: EnquiryReply, status = 200) => Response.json(body, { status })

async function readJson(request: Request): Promise<unknown> {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return null
  const body = await request.text()
  if (body.length > 30_000) return null
  try {
    return JSON.parse(body)
  } catch {
    return null
  }
}

async function save(enquiry: Enquiry, page: string) {
  const payload = await getPayload({ config })
  const { type, name, phone, email, facility, county, message, consent } = enquiry
  const details =
    enquiry.type === 'quote'
      ? {
          items: enquiry.items,
          role: enquiry.role,
          timeline: enquiry.timeline,
          budget: enquiry.budget,
          tenderReference: enquiry.tenderReference,
        }
      : {
          machine: enquiry.machine,
          serialNumber: enquiry.serialNumber,
          urgency: enquiry.urgency,
        }
  const saved = await payload.create({
    collection: 'enquiries',
    data: {
      status: 'new',
      source: 'form',
      type,
      name,
      phone,
      email: email || null,
      facility,
      county,
      message,
      consent,
      page,
      ...details,
    },
  })
  return { payload, id: saved.id, reference: saved.reference ?? '' }
}

/** Save first, then email, then hand over the WhatsApp link. */
export async function POST(request: Request) {
  const envelope = envelopeSchema.safeParse(await readJson(request))
  if (!envelope.success) {
    return reply({ ok: false, error: 'We could not read the form. Reload the page and try again.' }, 400)
  }
  const { enquiry: input, page, turnstileToken, website } = envelope.data
  // A bot filled in the hidden field. It learns nothing from the answer.
  if (website) return reply({ ok: false, error: 'We could not send this.' }, 400)

  const parsed = enquirySchema.safeParse(input)
  if (!parsed.success) {
    return reply({ ok: false, error: 'Some details are missing. Check the form and send it again.' }, 400)
  }
  const enquiry = parsed.data
  const whatsappUrl = (reference: string | null) => whatsappLink(whatsappMessage(enquiry, reference))

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (await tooManyRequests(ip)) {
    return reply(
      {
        ok: false,
        error: 'Several requests just came from your network. Wait ten minutes, or send this on WhatsApp now.',
        whatsappUrl: whatsappUrl(null),
      },
      429,
    )
  }
  if (!(await passesTurnstile(turnstileToken, ip))) {
    return reply(
      {
        ok: false,
        error: 'The spam check did not finish. Try again, or send this on WhatsApp now.',
        whatsappUrl: whatsappUrl(null),
      },
      403,
    )
  }

  try {
    const { payload, id, reference } = await save(enquiry, page.startsWith('/') ? page : '')
    const emailStatus = await emailEnquiry(enquiry, { id, reference, page })
    await payload
      .update({ collection: 'enquiries', id, data: { emailStatus } })
      .catch(() => console.error(`Email status of ${reference} not recorded`))
    return reply({ ok: true, reference, whatsappUrl: whatsappUrl(reference) })
  } catch (error) {
    console.error('Enquiry not saved:', error instanceof Error ? error.name : 'unknown error')
    return reply(
      {
        ok: false,
        error: 'We could not save your request, so it has not reached us. Please send it on WhatsApp instead.',
        whatsappUrl: whatsappUrl(null),
      },
      500,
    )
  }
}
