import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import { defaultSettings, type SiteSettings } from './site-settings'

/** Contact details from the admin. Without a database (GitHub checks) the defaults are used. */
export const getSettings = cache(async (): Promise<SiteSettings> => {
  if (!process.env.DATABASE_URI) return defaultSettings

  const payload = await getPayload({ config })
  const saved = await payload.findGlobal({ slug: 'settings' })
  const settings = { ...defaultSettings }
  for (const key of Object.keys(settings) as (keyof SiteSettings)[]) {
    settings[key] = saved[key] || settings[key]
  }
  return settings
})
