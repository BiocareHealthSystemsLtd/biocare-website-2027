/** Contact details used until someone saves Settings in the admin. */
export const defaultSettings = {
  salesPhone: '0723 835776',
  officePhone: '0110 039450',
  email: 'biocarehealthsystems@gmail.com',
  address: 'Ngara, Nairobi',
  weekdayOpens: '08:00',
  weekdayCloses: '17:00',
  saturdayOpens: '09:00',
  saturdayCloses: '13:00',
}

export type SiteSettings = typeof defaultSettings
export type OpeningHours = Pick<
  SiteSettings,
  'weekdayOpens' | 'weekdayCloses' | 'saturdayOpens' | 'saturdayCloses'
>

/** "17:00" becomes "5:00 pm". */
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':').map(Number)
  return `${hours % 12 || 12}:${String(minutes).padStart(2, '0')} ${hours < 12 ? 'am' : 'pm'}`
}

/** Whether the showroom is open at this moment, in Nairobi time (UTC+3 all year). */
export function openingStatus(hours: OpeningHours, now: Date): string {
  const nairobi = new Date(now.getTime() + 3 * 60 * 60 * 1000)
  const day = nairobi.getUTCDay()
  const time = nairobi.toISOString().slice(11, 16)
  if (day === 0) return 'closed today'

  const opens = day === 6 ? hours.saturdayOpens : hours.weekdayOpens
  const closes = day === 6 ? hours.saturdayCloses : hours.weekdayCloses
  if (time < opens) return `opens today at ${formatTime(opens)}`
  if (time < closes) return `open today until ${formatTime(closes)}`
  return 'closed now'
}

/** "0723 835776" becomes "tel:+254723835776". */
export function telLink(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  return `tel:+${digits.startsWith('0') ? `254${digits.slice(1)}` : digits}`
}
