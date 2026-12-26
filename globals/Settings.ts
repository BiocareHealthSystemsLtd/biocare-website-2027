import { revalidatePath } from 'next/cache'
import type { GlobalConfig, TextField } from 'payload'

import { anyone, isAdmin } from '@/lib/access'
import { defaultSettings, type SiteSettings } from '@/lib/site-settings'

const text = (name: keyof SiteSettings, label: string): TextField => ({
  name,
  label,
  type: 'text',
  required: true,
  defaultValue: defaultSettings[name],
})

const time = (name: keyof SiteSettings, label: string): TextField => ({
  name,
  label,
  type: 'text',
  required: true,
  defaultValue: defaultSettings[name],
  validate: (value: string | null | undefined) =>
    /^([01]\d|2[0-3]):[0-5]\d$/.test(value ?? '') || 'Use the 24-hour clock, for example 08:00 or 17:00.',
})

export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Contact details and hours',
  admin: {
    group: 'Settings',
    description: 'Shown in the top bar and footer of every page.',
  },
  access: { read: anyone, update: isAdmin },
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidatePath('/', 'layout')
        return doc
      },
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [text('salesPhone', 'Sales phone'), text('officePhone', 'Office phone')],
    },
    text('email', 'Email'),
    text('address', 'Showroom address'),
    {
      type: 'row',
      fields: [time('weekdayOpens', 'Mon to Fri opens'), time('weekdayCloses', 'Mon to Fri closes')],
    },
    {
      type: 'row',
      fields: [time('saturdayOpens', 'Saturday opens'), time('saturdayCloses', 'Saturday closes')],
    },
  ],
}
