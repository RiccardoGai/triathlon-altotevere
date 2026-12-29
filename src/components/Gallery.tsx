'use client'

import { useState } from 'react'
import type { SanityImage } from '@/lib/queries'
import { PhotoButton, PhotoGallery } from './PhotoGallery'

const FIRST = 24

/** Photo grid. The first ones are shown at once, the others on request; the full-screen view has them all. */
export function Gallery({ photos }: { photos: SanityImage[] }) {
  const [all, setAll] = useState(false)
  const shown = all ? photos : photos.slice(0, FIRST)
  return (
    <PhotoGallery photos={photos}>
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((photo, i) => (
          <PhotoButton
            key={i}
            photo={photo}
            index={i}
            sizes="(min-width: 860px) 310px, (min-width: 640px) 33vw, 50vw"
            className="aspect-square! w-full"
          />
        ))}
      </div>
      {shown.length < photos.length ? (
        <button type="button" className="button button--outline mt-6" onClick={() => setAll(true)}>
          Mostra tutte le {photos.length} foto
        </button>
      ) : null}
    </PhotoGallery>
  )
}
