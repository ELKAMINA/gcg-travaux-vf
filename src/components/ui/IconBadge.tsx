import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type IconBadgeProps = {
  children: ReactNode
  size?: 'md' | 'lg'
  className?: string
}

/** Pastille ronde verte contenant une icône (cartes de service). */
export function IconBadge({ children, size = 'md', className }: IconBadgeProps) {
  return (
    <span
      aria-hidden
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full bg-brand-500 text-white ring-4 ring-white',
        size === 'md' ? 'size-10 [&>svg]:size-5' : 'size-14 [&>svg]:size-7',
        className,
      )}
    >
      {children}
    </span>
  )
}
