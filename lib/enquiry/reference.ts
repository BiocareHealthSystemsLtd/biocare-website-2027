import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'

export const formatReference = (year: number, number: number) =>
  `BHS-${year}-${String(number).padStart(4, '0')}`

/** The year in Nairobi, so numbering restarts at the local new year. */
export const nairobiYear = (now: Date) =>
  new Date(now.getTime() + 3 * 60 * 60 * 1000).getUTCFullYear()

/** The next number for this year. The database counts, so two enquiries can never share one. */
export async function nextReference(payload: Payload, now = new Date()): Promise<string> {
  const year = nairobiYear(now)
  const { rows } = await payload.db.drizzle.execute(sql`
    INSERT INTO enquiry_counters (year, last_number) VALUES (${year}, 1)
    ON CONFLICT (year) DO UPDATE SET last_number = enquiry_counters.last_number + 1
    RETURNING last_number
  `)
  return formatReference(year, Number(rows[0].last_number))
}
