import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../lib/cn'
import { IconBadge } from '../ui/IconBadge'

export type ServiceCardProps = {
  title: string
  description: string
  image: string
  icon: ReactNode
  /** Lien « En savoir plus ». Masqué si absent. */
  href?: string
  className?: string
}

/**
 * Carte de service : image à gauche (en haut sur mobile), contenu à droite.
 * Améliorations par rapport à l'original : texte complet (plus tronqué),
 * zoom de l'image et élévation au survol, lien d'action.
 */
export function ServiceCard({
  title,
  description,
  image,
  icon,
  href,
  className,
}: ServiceCardProps) {
  return (
    <article
      className={cn(
        'group relative grid h-full overflow-hidden rounded-card border border-line bg-white shadow-card',
        'transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card-hover',
        'sm:grid-cols-[2fr_3fr]',
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto sm:min-h-64">
        <img
          src={image}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/0 to-ink/25" />
      </div>

      <div className="flex flex-col justify-center gap-3 p-5 sm:p-6 lg:p-7">
        <div className="flex items-center gap-3">
          <IconBadge>{icon}</IconBadge>
          <h3 className="text-xl font-extrabold text-body lg:text-2xl">{title}</h3>
        </div>
        <p className="leading-relaxed text-body">{description}</p>
        {href && (
          <a
            href={href}
            className="mt-1 inline-flex w-fit items-center gap-1.5 rounded text-sm font-bold text-brand-600 after:absolute after:inset-0 hover:text-brand-700 focus-visible:ring-4 focus-visible:ring-brand-300/60 focus-visible:outline-none"
          >
            En savoir plus
            <span className="sr-only"> sur {title}</span>
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
        )}
      </div>
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-400 transition-transform duration-300 group-hover:scale-x-100"
      />
    </article>
  )
}
