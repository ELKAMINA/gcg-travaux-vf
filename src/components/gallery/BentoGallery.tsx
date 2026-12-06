import { Images } from 'lucide-react'
import { cn } from '../../lib/cn'
import type { Photo } from '../../lib/photos'

export type BentoGalleryProps = {
  photos: Photo[]
  /** Ouvre la visionneuse sur la photo `index` */
  onOpen: (index: number) => void
  className?: string
}

/** Emplacement de chaque vignette selon leur nombre (1 à 5) : une grande + des petites. */
const layouts: Record<number, string[]> = {
  1: ['col-span-2 row-span-2 md:col-span-4'],
  2: ['col-span-2 row-span-2', 'col-span-2 row-span-2'],
  3: ['col-span-2 row-span-2', 'md:col-span-2', 'md:col-span-2'],
  4: ['col-span-2 row-span-2', 'col-span-2', '', ''],
  5: ['col-span-2 row-span-2', '', '', '', ''],
}

/**
 * Mosaïque de photos (« bento ») : jusqu'à 5 vignettes, la dernière indique
 * le nombre de photos restantes. Toutes ouvrent la visionneuse.
 */
export function BentoGallery({ photos, onOpen, className }: BentoGalleryProps) {
  const shown = photos.slice(0, 5)
  const spans = layouts[shown.length] ?? []
  const remaining = photos.length - shown.length + 1

  return (
    <ul
      className={cn(
        'grid auto-rows-[130px] grid-cols-2 gap-2 sm:auto-rows-[170px] sm:gap-3 md:grid-cols-4 lg:auto-rows-[200px]',
        className,
      )}
    >
      {shown.map((photo, i) => {
        const isLast = i === shown.length - 1 && photos.length > shown.length
        return (
          <li key={photo.src} className={cn('min-h-0', spans[i])}>
            <button
              type="button"
              onClick={() => onOpen(i)}
              aria-label={isLast ? `Voir les ${photos.length} photos` : `Agrandir : ${photo.alt}`}
              className="group/tile relative block size-full overflow-hidden rounded-xl bg-surface focus-visible:ring-4 focus-visible:ring-brand-300/70 focus-visible:outline-none"
            >
              <img
                src={photo.src}
                alt=""
                loading="lazy"
                className="size-full object-cover transition-transform duration-500 group-hover/tile:scale-105"
              />
              {isLast ? (
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-ink/60 text-white backdrop-blur-[2px] transition-colors group-hover/tile:bg-ink/70">
                  <Images className="size-6" aria-hidden />
                  <span className="text-xl font-extrabold">+{remaining}</span>
                  <span className="text-xs font-semibold">photos</span>
                </span>
              ) : (
                <span className="absolute inset-0 bg-ink/0 transition-colors group-hover/tile:bg-ink/10" />
              )}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
