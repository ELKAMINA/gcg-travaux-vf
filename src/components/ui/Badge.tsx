import type { HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/cn'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap',
  {
    variants: {
      variant: {
        solid: 'bg-brand-400 text-body',
        soft: 'bg-brand-50 text-brand-700 ring-1 ring-brand-200 ring-inset',
        glass: 'bg-white/90 text-body shadow-sm backdrop-blur',
      },
    },
    defaultVariants: { variant: 'solid' },
  },
)

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants> & {
    /** Affiche un point lumineux animé (ex. disponibilité 24/7) */
    pulse?: boolean
  }

export function Badge({ variant, pulse, className, children, ...rest }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...rest}>
      {pulse && (
        <span className="relative flex size-2" aria-hidden>
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-current" />
        </span>
      )}
      {children}
    </span>
  )
}
