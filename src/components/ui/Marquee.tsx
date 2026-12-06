import { cn } from '../../lib/cn'

export type MarqueeProps = {
  items: string[]
  className?: string
}

/** Bandeau défilant infini (logos clients). S'arrête au survol, bords en fondu. */
export function Marquee({ items, className }: MarqueeProps) {
  return (
    <div
      className={cn(
        'group relative w-full overflow-hidden',
        '[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]',
        className,
      )}
    >
      <ul className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused] sm:gap-4">
        {[...items, ...items].map((name, i) => (
          <li
            key={`${name}-${i}`}
            aria-hidden={i >= items.length || undefined}
            className="min-w-32 rounded-lg bg-white px-5 py-2 text-center text-sm font-bold text-brand-500 shadow-sm sm:min-w-40 sm:px-6 sm:text-base"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}
