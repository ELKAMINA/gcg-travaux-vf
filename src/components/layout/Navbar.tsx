import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { Logo } from '../ui/Logo'
import { SmartLink } from '../ui/SmartLink'
import { useLocation } from 'react-router'

export type NavbarProps = {
  links: ReadonlyArray<{ label: string; href: string }>
  cta: { label: string; href: string }
}

export function Navbar({ links, cta }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const isCurrent = (href: string) => (href === pathname ? ('page' as const) : undefined)

  // Ferme le menu mobile avec la touche Échap
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Referme le menu si l'écran repasse en largeur bureau (rotation de tablette…)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 shadow-sm backdrop-blur">
      <nav
        aria-label="Navigation principale"
        className="flex min-h-16 items-center justify-between px-4 md:min-h-20 lg:px-6"
      >
        <Logo href="/" />

        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          {links.map((link) => (
            <SmartLink
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href)}
              className="relative rounded py-1 font-semibold text-body transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand-500 after:transition-transform hover:text-brand-500 hover:after:scale-x-100 focus-visible:ring-4 focus-visible:ring-brand-300/60 focus-visible:outline-none aria-[current=page]:text-brand-500 aria-[current=page]:after:scale-x-100"
            >
              {link.label}
            </SmartLink>
          ))}
          <Button href={cta.href} className="ml-2">
            {cta.label}
          </Button>
        </div>

        <button
          type="button"
          className="-mr-1 rounded-full p-2.5 text-body hover:bg-brand-50 focus-visible:ring-4 focus-visible:ring-brand-300/60 focus-visible:outline-none md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          'grid border-t border-line transition-[grid-template-rows] duration-300 md:hidden',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] border-transparent',
        )}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className="flex flex-col gap-1 p-4">
            {links.map((link) => (
              <SmartLink
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-semibold text-body hover:bg-brand-50 hover:text-brand-600"
              >
                {link.label}
              </SmartLink>
            ))}
            <Button href={cta.href} onClick={() => setOpen(false)} className="mt-2">
              {cta.label}
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
