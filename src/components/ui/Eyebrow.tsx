import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Petit sur-titre en capitales au-dessus des titres de section (« SERVICES »). */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn('text-xs font-extrabold tracking-[0.12em] text-brand-500 uppercase', className)}
    >
      {children}
    </p>
  )
}
