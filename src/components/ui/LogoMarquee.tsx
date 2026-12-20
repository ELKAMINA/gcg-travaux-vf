import type { CSSProperties } from 'react'
import { cn } from '../../lib/cn'
import { ClientLogo } from './ClientLogo'

export type LogoItem = {
  slug?: string
  name: string
  /** Logo détouré (PNG transparent) : seule sa forme est utilisée, la couleur vient du texte. Sans logo : le nom en toutes lettres */
  logo?: string
  /** Largeur / hauteur du logo détouré, pour égaliser visuellement les tailles */
  ratio?: number
}

export type LogoMarqueeProps = {
  items: LogoItem[]
  /** Secondes par logo : plus la valeur est grande, plus le défilement est lent */
  secondsPerItem?: number
  className?: string
}

/**
 * Bandeau de logos clients qui défile en continu (style HubSpot).
 * - Logos monochromes : couleur = `currentColor` (par défaut text-body), via un masque CSS.
 * - Tailles égalisées à l'œil : chaque logo occupe à peu près la même surface.
 * - Boucle parfaite : la liste est dupliquée et la piste glisse de -50 %.
 * - Pause au survol ; immobile et centré si « réduire les animations » est activé.
 */
export function LogoMarquee({ items, secondsPerItem = 5, className }: LogoMarqueeProps) {
  const list = (copy: number) => (
    <ul
      aria-hidden={copy > 0 || undefined}
      className={cn('flex shrink-0 items-center', copy > 0 && 'motion-reduce:hidden')}
    >
      {items.map((item) => (
        <li key={`${item.name}-${copy}`} className="shrink-0 px-6 sm:px-10">
          <ClientLogo
            {...item}
            decorative={copy > 0}
            className="opacity-90 transition-opacity duration-200 hover:opacity-100"
          />
        </li>
      ))}
    </ul>
  )

  return (
    <div
      className={cn(
        'group relative w-full overflow-hidden [--logo-base:58px] sm:[--logo-base:72px]',
        '[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]',
        className,
      )}
    >
      <div
        className="flex w-max animate-marquee will-change-transform group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center"
        style={{ '--marquee-duration': `${items.length * secondsPerItem}s` } as CSSProperties}
      >
        {list(0)}
        {list(1)}
      </div>
    </div>
  )
}
