import type { CSSProperties } from 'react'
import { cn } from '../../lib/cn'

export type ClientLogoProps = {
  name: string
  /** PNG détouré : seule la forme est utilisée, la couleur vient du texte (currentColor) */
  logo: string
  /** Largeur / hauteur du logo, pour égaliser visuellement les tailles */
  ratio: number
  /** Hauteur de référence d'un logo « moyen » (CSS), ex. '56px'. Défaut : variable --logo-base */
  base?: string
  /** Logo décoratif (déjà nommé à côté) : masqué aux lecteurs d'écran */
  decorative?: boolean
  className?: string
}

/**
 * Logo client monochrome, à surface visuelle constante :
 * un logo compact est un peu plus haut, un logo allongé un peu plus bas.
 */
export function ClientLogo({ name, logo, ratio, base, decorative, className }: ClientLogoProps) {
  const style: CSSProperties = {
    height: `calc(${base ?? 'var(--logo-base, 56px)'} / ${Math.sqrt(ratio).toFixed(3)})`,
    aspectRatio: ratio,
    maskImage: `url("${logo}")`,
    WebkitMaskImage: `url("${logo}")`,
    maskSize: 'contain',
    WebkitMaskSize: 'contain',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskPosition: 'center',
    WebkitMaskPosition: 'center',
  }
  return (
    <span
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      className={cn('block shrink-0 bg-current', className)}
      style={style}
    />
  )
}
