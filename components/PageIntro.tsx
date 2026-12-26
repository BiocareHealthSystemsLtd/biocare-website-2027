import type { ReactNode } from 'react'

import type { Crumb } from '@/lib/seo/json-ld'
import { Breadcrumbs } from './Breadcrumbs'

type PageIntroProps = { trail: Crumb[]; title: string; intro?: string | null; children?: ReactNode }

/** Breadcrumbs, title and one-line intro, kept short so lists start on the first screen. */
export function PageIntro({ trail, title, intro, children }: PageIntroProps) {
  return (
    <div className="mb-8">
      <Breadcrumbs trail={trail} />
      <h1 className="mt-2 text-h1 font-bold">{title}</h1>
      {intro ? <p className="mt-3 max-w-[65ch] text-lead">{intro}</p> : null}
      {children}
    </div>
  )
}
