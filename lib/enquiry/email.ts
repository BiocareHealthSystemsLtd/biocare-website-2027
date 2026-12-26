import nodemailer from 'nodemailer'

import { siteUrl } from '@/lib/seo/metadata'
import { emailSubject, enquiryLines } from './message'
import type { Enquiry } from './schema'

export type EmailStatus = 'sent' | 'failed' | 'not-set-up'

type SavedEnquiry = { id: number; reference: string; page: string }

/** Emails the sales inbox. Never throws: the enquiry is already saved and must not be lost. */
export async function emailEnquiry(enquiry: Enquiry, saved: SavedEnquiry): Promise<EmailStatus> {
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  if (!user || !pass) return 'not-set-up'

  try {
    const transport = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 12000,
    })
    await transport.sendMail({
      from: { name: 'Biocare website', address: user },
      to: process.env.ENQUIRY_TO || user,
      replyTo: enquiry.email || undefined,
      subject: emailSubject(enquiry, saved.reference),
      text: [
        ...enquiryLines(enquiry, saved.reference),
        '',
        ...(saved.page ? [`Sent from: ${siteUrl}${saved.page}`] : []),
        `Open in the admin: ${siteUrl}/admin/collections/enquiries/${saved.id}`,
      ].join('\n'),
    })
    return 'sent'
  } catch (error) {
    // Only the code: the full error can repeat the buyer's details in the logs.
    const code = error instanceof Error && 'code' in error ? String(error.code) : 'unknown'
    console.error(`SMTP: email for ${saved.reference} failed (${code})`)
    return 'failed'
  }
}
