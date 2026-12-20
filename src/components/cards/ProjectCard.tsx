import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../lib/cn'
import { Badge } from '../ui/Badge'
import { ClientLogo } from '../ui/ClientLogo'
import { SmartLink } from '../ui/SmartLink'

export type ProjectCardProps = {
  title: string
  description: string
  /** Photo de couverture. Sans photo, le logo du client (`logo`) est affiché à la place. */
  image?: string
  logo?: { name: string; logo?: string; ratio?: number }
  /** Type de chantier affiché en étiquette (ex. « Rénovation ») */
  category?: string
  href?: string
  /**
   * `overlay` (par défaut) : texte posé sur la photo, style portfolio.
   * `classic` : photo puis texte sur fond blanc, comme le site d'origine.
   */
  variant?: 'overlay' | 'classic'
  className?: string
}

export function ProjectCard({
  title,
  description,
  image,
  logo,
  category,
  href = '#projects',
  variant = 'overlay',
  className,
}: ProjectCardProps) {
  // Lien couvrant toute la carte : une seule cible cliquable et focusable.
  const link = (
    <SmartLink
      href={href}
      aria-label={`Voir les réalisations : ${title}`}
      className="absolute inset-0 z-10 rounded-card focus-visible:ring-4 focus-visible:ring-brand-300/70 focus-visible:outline-none"
    />
  )

  if (variant === 'classic') {
    return (
      <article
        className={cn(
          'group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover',
          className,
        )}
      >
        {link}
        <div className="relative aspect-[3/2] overflow-hidden">
          {image ? (
            <img
              src={image}
              alt=""
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex size-full items-center justify-center bg-brand-50 text-body">
              {logo && <ClientLogo {...logo} base="56px" decorative />}
            </div>
          )}
          {category && (
            <Badge variant="glass" className="absolute top-3 left-3">
              {category}
            </Badge>
          )}
        </div>
        <div className="p-5 text-center">
          <h3 className="text-lg font-extrabold text-body">{title}</h3>
          <p className="mt-1 text-sm text-body">{description}</p>
        </div>
      </article>
    )
  }

  return (
    <article
      className={cn(
        'group relative isolate aspect-[4/3] overflow-hidden rounded-card bg-ink shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover',
        className,
      )}
    >
      {link}
      {image ? (
        <img
          src={image}
          alt=""
          loading="lazy"
          className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      ) : (
        <div className="absolute inset-0 -z-10 flex items-center justify-center bg-gradient-to-br from-brand-50 to-brand-200 pb-16 text-body">
          {logo && <ClientLogo {...logo} base="64px" decorative />}
        </div>
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent transition-opacity duration-300 group-hover:from-ink/90" />

      {category && (
        <Badge variant="glass" className="absolute top-4 left-4">
          {category}
        </Badge>
      )}
      <span
        aria-hidden
        className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-white/90 text-body opacity-0 backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:bg-brand-500 group-hover:text-white group-hover:opacity-100"
      >
        <ArrowUpRight className="size-5" />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-5 text-left text-white">
        <h3 className="text-xl font-extrabold">{title}</h3>
        <p className="mt-1 text-sm text-white/80">{description}</p>
        <span
          aria-hidden
          className="mt-3 block h-0.5 w-10 bg-brand-500 transition-all duration-300 group-hover:w-20"
        />
      </div>
    </article>
  )
}
