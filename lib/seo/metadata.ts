import type { Metadata } from 'next'

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

type PageSeo = { title: string; description: string; path: string }

/** Title, description and canonical address for one public page. */
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'Biocare Health Systems', locale: 'en_KE' },
  }
}
