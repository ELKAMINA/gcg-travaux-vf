import { cn } from '../../lib/cn'
import { SmartLink } from './SmartLink'

export type LogoProps = {
  /**
   * `header` : emblème GCG + nom en texte HTML (net à petite taille, lisible par Google).
   * `full` : logo complet (emblème + « Maintenance — Global Service »), pour le hero.
   */
  variant?: 'header' | 'full'
  /**
   * `full` uniquement. `dark` : version d'origine, pour fond clair.
   * `light` : texte éclairci, avec slogan et pictogrammes, fond transparent, pour fond sombre ou photo.
   */
  tone?: 'dark' | 'light'
  /** `full` uniquement : pose le logo sur une carte blanche (alternative à `tone="light"`). */
  framed?: boolean
  /** Lien de retour à l'accueil (header). Sans `href`, le logo n'est pas cliquable. */
  href?: string
  className?: string
}

const NAME = 'GCG Maintenance — Global Service'

export function Logo({
  variant = 'header',
  tone = 'dark',
  framed = false,
  href,
  className,
}: LogoProps) {
  const content =
    variant === 'header' ? (
      <span className="flex items-center gap-2.5">
        <img
          src="/logo-gcg-mark.webp"
          alt=""
          width={300}
          height={180}
          fetchPriority="high"
          className="h-10 w-auto md:h-12"
        />
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-extrabold tracking-[0.14em] text-body uppercase md:text-base">
            Maintenance
          </span>
          <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-brand-500 uppercase md:text-[11px]">
            Global Service
          </span>
        </span>
      </span>
    ) : (
      <span
        className={cn(
          'inline-flex',
          framed &&
            'rounded-card bg-white/95 p-3 shadow-card-hover ring-1 ring-white/60 backdrop-blur',
        )}
      >
        <img
          src={tone === 'light' ? '/logo-gcg-light.webp' : '/logo-gcg.webp'}
          alt={href ? '' : NAME}
          width={tone === 'light' ? 560 : 480}
          height={tone === 'light' ? 575 : 388}
          fetchPriority="high"
          className="h-auto w-full"
        />
      </span>
    )

  if (!href) return <span className={cn('inline-block', className)}>{content}</span>

  return (
    <SmartLink
      href={href}
      aria-label={`${NAME} — retour à l'accueil`}
      className={cn(
        'inline-block rounded-lg focus-visible:ring-4 focus-visible:ring-brand-300/60 focus-visible:outline-none',
        className,
      )}
    >
      {content}
    </SmartLink>
  )
}
