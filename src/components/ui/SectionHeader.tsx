import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Eyebrow } from './Eyebrow'

export type SectionHeaderProps = {
  eyebrow: string
  title: string
  /** Élément placé à droite du titre (badge, lien « Voir tous »…) */
  aside?: ReactNode
  /**
   * `center` : titre centré, aside éventuel à droite (Services).
   * `split` : titre à gauche, aside à droite (Réalisations).
   */
  align?: 'center' | 'split'
  id?: string
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  aside,
  align = 'center',
  id,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-6 md:mb-10', className)}>
      <Eyebrow className="mb-3 text-center">{eyebrow}</Eyebrow>
      <div
        className={cn(
          'flex flex-col items-center gap-4',
          align === 'center' ? 'lg:flex-row lg:justify-center' : 'md:flex-row md:justify-between',
        )}
      >
        <h2
          id={id}
          className={cn(
            'text-3xl leading-tight font-bold tracking-tight text-balance text-body sm:text-4xl md:text-5xl lg:text-6xl lg:leading-[1.15]',
            align === 'center' ? 'text-center' : 'text-center md:text-left',
            align === 'center' && aside && 'lg:flex-1',
          )}
        >
          {title}
        </h2>
        {aside && <div className="shrink-0">{aside}</div>}
      </div>
    </div>
  )
}
