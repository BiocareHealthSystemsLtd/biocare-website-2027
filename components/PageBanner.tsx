import Image from 'next/image'
import type { ReactNode } from 'react'

import type { Scene } from '@/lib/photos'
import type { Crumb } from '@/lib/seo/json-ld'
import { Container } from './Container'
import { PageIntro } from './PageIntro'

/** White text on a photograph. One flat layer of ink keeps the text readable on any picture. */
export function PhotoBackdrop({ photo, children }: { photo: Scene; children: ReactNode }) {
  return (
    <div className="on-photo relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={photo.src}
        alt=""
        fill
        preload
        fetchPriority="high"
        quality={50}
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/72" />
      {children}
      {photo.credit ? (
        <Container>
          <a
            href={photo.credit.href}
            className="flex min-h-11 w-fit items-center text-small hover:underline"
          >
            {photo.credit.text}
          </a>
        </Container>
      ) : null}
    </div>
  )
}

type PageBannerProps = {
  trail: Crumb[]
  title: string
  intro?: string | null
  photo?: Scene | null
  children?: ReactNode
}

/** The top of a page across the full width. Goes above the page's own Container. */
export function PageBanner({ photo, ...intro }: PageBannerProps) {
  if (!photo) {
    return (
      <Container className="pt-6 md:pt-8">
        <PageIntro {...intro} />
      </Container>
    )
  }
  return (
    <div className="mb-8 md:mb-12">
      <PhotoBackdrop photo={photo}>
        <Container className="pt-4 md:pt-10 md:pb-4">
          <PageIntro {...intro} />
        </Container>
      </PhotoBackdrop>
    </div>
  )
}
