/** Contact details used until someone saves Settings in the admin. */
export const defaultSettings = {
  salesPhone: '0723 835776',
  officePhone: '0110 039450',
  email: 'biocarehealthsystems@gmail.com',
  address: 'Githinji Investments Building, Ground Floor, Chambers Road, Ngara, Nairobi',
  weekdayOpens: '08:00',
  weekdayCloses: '17:00',
  saturdayOpens: '09:00',
  saturdayCloses: '13:00',
}

/** The showroom on Google Maps: Biocare's own listing. */
export const showroomMap = {
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=Biocare%20Health%20Systems%20Limited%2C%20Chambers%20Road%2C%20Ngara%2C%20Nairobi',
  embed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.825227749008!2d36.82420807584557!3d-1.2783935359779374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f172e2cf6c4df%3A0xe9f7df8640f1a30f!2sBiocare%20Health%20Systems%20Limited!5e0!3m2!1sen!2ske!4v1719398845012!5m2!1sen!2ske',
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
