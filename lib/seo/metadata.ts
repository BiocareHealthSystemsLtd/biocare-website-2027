import type { Metadata } from 'next'

// Vercel provides the production address by itself; NEXT_PUBLIC_SITE_URL overrides it at launch.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000')
).replace(/\/$/, '')

/** True only on the real domain. Everywhere else the site keeps itself out of Google. */
export const isLaunched =
  process.env.VERCEL_ENV === 'production' &&
  new URL(siteUrl).hostname === 'biocarehealthsystems.co.ke'

type PageSeo = { title: string; description: string; path: string; image?: string; noindex?: boolean }

/** Title, description and canonical address for one public page. */
export function pageMetadata({ title, description, path, image, noindex }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Biocare Health Systems',
      locale: 'en_KE',
      images: [image ?? '/brand/share.png'],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}

/** A page's own words, with a closing line that says where when there is room for it. */
export function describe(text: string, ending: string): string {
  const full = `${text.trim()} ${ending}`
  return full.length <= 160 ? full : shorten(text)
}

/** Cuts text at a word so Google shows a whole sentence fragment, not half a word. */
export function shorten(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  return `${clean.slice(0, clean.lastIndexOf(' ', max - 1)).replace(/[,.;:]$/, '')}…`
}
