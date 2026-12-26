import type { Metadata } from 'next'
import { Archivo, IBM_Plex_Sans } from 'next/font/google'
import type { ReactNode } from 'react'

import { Analytics } from '@/components/Analytics'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { TopBar } from '@/components/TopBar'
import { getSettings } from '@/lib/get-settings'
import { isLaunched, siteUrl } from '@/lib/seo/metadata'
import '../globals.css'

// Edits in the admin show at once; this also picks up edits made on another Vercel address.
export const revalidate = 300

// Variable font: the width axis gives the 87.5 semi-condensed cut set in globals.css.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
})

const plex = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plex',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...(isLaunched ? {} : { robots: { index: false, follow: false } }),
}

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const settings = await getSettings()
  return (
    <html lang="en-KE" className={`${archivo.variable} ${plex.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#content"
          className="sr-only z-20 bg-white p-3 font-semibold text-blue focus:not-sr-only focus:absolute"
        >
          Skip to the page content
        </a>
        <TopBar settings={settings} />
        <SiteHeader />
        <main id="content" tabIndex={-1} className="flex-1 scroll-mt-28 outline-none!">
          {children}
        </main>
        <SiteFooter settings={settings} />
        <Analytics />
      </body>
    </html>
  )
}
