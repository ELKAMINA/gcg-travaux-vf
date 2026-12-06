import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef } from 'react'
import { cn } from '../../lib/cn'
import type { Photo } from '../../lib/photos'

export type LightboxProps = {
  photos: Photo[]
  /** Photo affichée ; `null` = visionneuse fermée */
  index: number | null
  title?: string
  onIndexChange: (index: number) => void
  onClose: () => void
}

/**
 * Visionneuse plein écran accessible (élément <dialog> natif) :
 * flèches du clavier, Échap, balayage sur mobile, miniatures, compteur.
 */
export function Lightbox({ photos, index, title, onIndexChange, onClose }: LightboxProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const thumbs = useRef<HTMLDivElement>(null)
  const startX = useRef<number | null>(null)
  const open = index !== null && photos.length > 0
  const count = photos.length

  const go = useCallback(
    (delta: number) => index !== null && onIndexChange((index + delta + count) % count),
    [index, count, onIndexChange],
  )

  // Ouverture / fermeture + blocage du défilement de la page
  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  // Précharge les photos voisines et centre la miniature active
  useEffect(() => {
    if (index === null) return
    for (const d of [-1, 1]) new Image().src = photos[(index + d + count) % count]?.src ?? ''
    thumbs.current
      ?.querySelector<HTMLElement>(`[data-index="${index}"]`)
      ?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [index, photos, count])

  const current = index !== null ? photos[index] : undefined

  return (
    <dialog
      ref={dialog}
      aria-label={title ? `Galerie ${title}` : 'Galerie photos'}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-0 text-white backdrop:bg-black/70 open:flex open:flex-col"
    >
      {current && (
        <>
          <header className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="min-w-0 truncate text-sm font-semibold sm:text-base">
              {title && <span className="mr-3">{title}</span>}
              <span className="text-white/70 tabular-nums">
                {index! + 1} / {count}
              </span>
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la galerie"
              className="rounded-full p-2.5 hover:bg-white/10 focus-visible:ring-4 focus-visible:ring-brand-300/60 focus-visible:outline-none"
            >
              <X className="size-6" />
            </button>
          </header>

          <div
            className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-2 select-none sm:px-20"
            onPointerDown={(e) => (startX.current = e.clientX)}
            onPointerUp={(e) => {
              if (startX.current === null) return
              const dx = e.clientX - startX.current
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
              startX.current = null
            }}
            onClick={(e) => e.target === e.currentTarget && onClose()}
          >
            <img
              key={current.src}
              src={current.src}
              alt={current.alt}
              draggable={false}
              className="max-h-full max-w-full animate-fade-up rounded-lg object-contain shadow-2xl [animation-duration:250ms]"
            />
            {count > 1 && (
              <>
                <NavButton side="left" onClick={() => go(-1)} />
                <NavButton side="right" onClick={() => go(1)} />
              </>
            )}
          </div>

          {count > 1 && (
            <div
              ref={thumbs}
              className="flex [scrollbar-width:none] gap-2 overflow-x-auto px-4 py-3 sm:justify-center sm:px-6 [&::-webkit-scrollbar]:hidden"
            >
              {photos.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  data-index={i}
                  onClick={() => onIndexChange(i)}
                  aria-label={`Voir la photo ${i + 1}`}
                  aria-current={i === index || undefined}
                  className={cn(
                    'size-14 shrink-0 overflow-hidden rounded-md ring-2 transition sm:size-16',
                    'focus-visible:ring-brand-300 focus-visible:outline-none',
                    i === index
                      ? 'opacity-100 ring-brand-500'
                      : 'opacity-50 ring-transparent hover:opacity-90',
                  )}
                >
                  <img src={p.src} alt="" loading="lazy" className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </dialog>
  )
}

function NavButton({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  const Icon = side === 'left' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === 'left' ? 'Photo précédente' : 'Photo suivante'}
      className={cn(
        'absolute top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 backdrop-blur transition hover:bg-white/25 focus-visible:ring-4 focus-visible:ring-brand-300/60 focus-visible:outline-none sm:block',
        side === 'left' ? 'left-4' : 'right-4',
      )}
    >
      <Icon className="size-7" />
    </button>
  )
}
