'use client'

import Image from 'next/image'
import { useState } from 'react'

import type { Photo } from '@/lib/catalogue/format'

export function ProductPhotos({ photos }: { photos: Photo[] }) {
  const [selected, setSelected] = useState(0)
  const main = photos[selected] ?? photos[0]

  return (
    <div className="flex flex-col gap-3">
      <div className="relative flex aspect-4/3 items-center justify-center rounded-card bg-steel">
        {main ? (
          <Image
            src={main.url}
            alt={main.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1280px) 590px, (min-width: 1024px) 46vw, 92vw"
            className="object-contain p-4 mix-blend-multiply md:p-6"
          />
        ) : (
          <p className="text-label text-slate">Photo to follow</p>
        )}
      </div>
      {photos.length > 1 && (
        <ul className="flex flex-wrap gap-3">
          {photos.map((photo, index) => (
            <li key={photo.url}>
              <button
                type="button"
                aria-label={`Show photo: ${photo.alt}`}
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className="relative block h-14 w-18 cursor-pointer rounded-tag border border-rule bg-steel aria-pressed:border-2 aria-pressed:border-plum"
              >
                <Image src={photo.url} alt="" fill sizes="72px" className="object-contain p-1" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
