import type { Metadata } from 'next'
import { Archivo, IBM_Plex_Sans } from 'next/font/google'
import type { ReactNode } from 'react'

import { SiteHeader } from '@/components/SiteHeader'
import { TopBar } from '@/components/TopBar'
import { siteUrl } from '@/lib/seo/metadata'
import '../globals.css'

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
  // Keeps the unfinished site out of Google. Remove on launch day.
  robots: { index: false, follow: false },
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-KE" className={`${archivo.variable} ${plex.variable}`}>
      <body>
        <TopBar />
        <SiteHeader />
        {children}
      </body>
    </html>
  )
}
