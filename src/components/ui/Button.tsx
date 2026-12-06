import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../lib/cn'
import { SmartLink } from './SmartLink'

const buttonVariants = cva(
  [
    'group/btn relative inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap',
    'transition-all duration-200 ease-out active:scale-[0.97]',
    'focus-visible:ring-4 focus-visible:ring-brand-300/60 focus-visible:outline-none',
    'disabled:pointer-events-none disabled:opacity-50',
  ],
  {
    variants: {
      variant: {
        /** Action principale : « Demander un devis », « Nos services » */
        primary:
          'bg-brand-500 text-white shadow-brand hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-brand-lg',
        /** Action secondaire posée sur une image ou un fond sombre */
        light:
          'border border-white/70 bg-white/10 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-body',
        /** Action secondaire sur fond clair */
        outline:
          'border-2 border-brand-500 text-brand-500 hover:-translate-y-0.5 hover:bg-brand-500 hover:text-white',
        /** Lien d'action discret : « Voir tous » */
        link: 'rounded-md text-brand-500 hover:text-brand-600',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 text-[15px]',
        lg: 'h-13 px-7 text-base',
      },
    },
    compoundVariants: [{ variant: 'link', className: 'h-auto min-h-11 px-1' }],
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

type CommonProps = VariantProps<typeof buttonVariants> & {
  children: ReactNode
  /** Icône avant le libellé */
  icon?: ReactNode
  /** Ajoute une flèche qui glisse au survol */
  withArrow?: boolean
  className?: string
}

type AsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & { href?: undefined }
type AsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & { href: string }

export type ButtonProps = AsButton | AsLink

/**
 * Bouton du design system. Rendu en `<a>` si `href` est fourni, sinon en `<button>`.
 */
export function Button({
  variant,
  size,
  icon,
  withArrow,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className)
  const content = (
    <>
      {icon && <span className="[&>svg]:size-[1.15em]">{icon}</span>}
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          aria-hidden
          className="size-[1.1em] transition-transform duration-200 group-hover/btn:translate-x-1"
        />
      )}
    </>
  )

  if (rest.href !== undefined) {
    return (
      <SmartLink
        className={classes}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })}
      >
        {content}
      </SmartLink>
    )
  }
  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  )
}
