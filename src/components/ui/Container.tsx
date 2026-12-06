import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

/** Largeur maximale et marges latérales communes à toutes les sections. */
export function Container({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mx-auto w-full max-w-6xl px-4 md:px-8', className)} {...rest} />
}
