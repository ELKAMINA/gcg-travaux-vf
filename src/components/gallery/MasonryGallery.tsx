import { useState } from 'react'
import { Button } from '../ui/Button'
import type { Photo } from '../../lib/photos'

export type MasonryGalleryProps = {
  photos: Photo[]
  onOpen: (index: number) => void
  /** Nombre de photos affichées avant le bouton « Voir toutes les photos » */
  initial?: number
}

/** Galerie en colonnes (photos non recadrées), avec bouton pour tout afficher. */
export function MasonryGallery({ photos, onOpen, initial = 9 }: MasonryGalleryProps) {
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? photos : photos.slice(0, initial)

  return (
    <div>
      <ul className="columns-2 gap-2 sm:gap-3 md:columns-3 [&>li]:mb-2 sm:[&>li]:mb-3">
        {visible.map((photo, i) => (
          <li key={photo.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => onOpen(i)}
              aria-label={`Agrandir : ${photo.alt}`}
              className="group/tile block w-full overflow-hidden rounded-xl bg-surface focus-visible:ring-4 focus-visible:ring-brand-300/70 focus-visible:outline-none"
            >
              <img
                src={photo.src}
                alt=""
                loading="lazy"
                className="w-full transition-transform duration-500 group-hover/tile:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>
      {photos.length > initial && (
        <div className="mt-6 flex justify-center">
          <Button variant="outline" onClick={() => setExpanded((e) => !e)}>
            {expanded ? 'Afficher moins' : `Voir les ${photos.length} photos`}
          </Button>
        </div>
      )}
    </div>
  )
}
