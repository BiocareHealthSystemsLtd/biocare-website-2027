import type { MetadataRoute } from 'next'

import { siteUrl } from '@/lib/seo/metadata'

/** Before launch the pages themselves say "noindex", which Google can only see if it may read them. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: ['/', '/api/media/file/'], disallow: ['/admin', '/api/'] },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
