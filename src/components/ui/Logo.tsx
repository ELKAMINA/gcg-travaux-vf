import { cn } from '../../lib/cn'

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#home" aria-label="GCG Global Services — accueil" className={cn('block', className)}>
      <img
        src="/logo-gris.png"
        alt=""
        width={90}
        height={70}
        className="h-14 w-[72px] object-contain object-left opacity-40 transition-opacity duration-200 hover:opacity-100 md:h-[70px] md:w-[90px]"
      />
    </a>
  )
}
