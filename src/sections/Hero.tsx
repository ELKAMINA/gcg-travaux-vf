import { Building2, Check, Clock, SprayCan, Wrench } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { IconBadge } from '../components/ui/IconBadge'
import { Logo } from '../components/ui/Logo'

const tradeIcons: Record<string, ReactNode> = {
  wrench: <Wrench />,
  building: <Building2 />,
  cleaning: <SprayCan />,
}

export type HeroProps = {
  tagline: string
  title: string
  titleHighlight?: string
  subtitle: string
  highlights: readonly string[]
  trades: readonly { icon: string; label: string }[]
  background: string
}

/** Met en vert la partie `highlight` du titre, si elle s'y trouve. */
function HighlightedTitle({ title, highlight }: { title: string; highlight?: string }) {
  const i = highlight ? title.indexOf(highlight) : -1
  if (!highlight || i < 0) return <>{title}</>
  return (
    <>
      {title.slice(0, i)}
      <span className="text-brand-400">{highlight}</span>
      {title.slice(i + highlight.length)}
    </>
  )
}

export function Hero({
  tagline,
  title,
  titleHighlight,
  subtitle,
  highlights,
  trades,
  background,
}: HeroProps) {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-ink bg-cover bg-center text-white"
      style={{ backgroundImage: `url("${background}")` }}
    >
      {/* Dégradé : sombre côté texte, la photo reste visible à droite */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/85 to-ink/75 lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/70 lg:to-ink/30" />

      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:min-h-[600px] lg:grid-cols-[1.5fr_1fr] lg:gap-12 lg:py-20">
        {/* Colonne texte */}
        <div className="max-w-2xl lg:max-w-none">
          <p className="inline-flex animate-fade-up items-center gap-2.5 rounded-2xl bg-white/10 py-1.5 pr-4 pl-1.5 text-xs font-semibold text-white/90 ring-1 ring-white/20 backdrop-blur sm:rounded-full sm:text-sm">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white p-1">
              <img src="/logo-gcg-mark.webp" alt="" width={300} height={180} className="w-full" />
            </span>
            {tagline}
          </p>

          <h1 className="mt-6 animate-fade-up text-[26px] leading-snug font-extrabold tracking-tight text-pretty [animation-delay:80ms] sm:text-3xl md:text-4xl lg:text-[38px] lg:leading-[1.2] xl:text-[42px]">
            <HighlightedTitle title={title} highlight={titleHighlight} />
          </h1>

          <p className="mt-5 animate-fade-up text-base text-white/80 [animation-delay:160ms] md:text-lg">
            {subtitle}
          </p>

          <div className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:flex-row sm:gap-4">
            <Button href="#services" size="lg" withArrow>
              Nos services
            </Button>
            <Button href="#projects" size="lg" variant="light">
              Nos travaux réalisés
            </Button>
          </div>

          <ul className="mt-8 flex animate-fade-up flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/85 [animation-delay:320ms]">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span className="flex size-5 items-center justify-center rounded-full bg-brand-400/20 text-brand-300">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Carte de marque : ordinateur uniquement */}
        <div className="relative hidden animate-fade-up [animation-delay:200ms] lg:block">
          <div className="rounded-[1.75rem] bg-white/95 p-7 pb-12 text-ink shadow-2xl ring-1 ring-white/60 backdrop-blur xl:p-8 xl:pb-12">
            <Logo variant="full" className="mx-auto block w-52 xl:w-60" />
            <div className="my-6 h-px bg-gradient-to-r from-transparent via-brand-300 to-transparent" />
            <ul className="grid grid-cols-3 gap-3">
              {trades.map((t) => (
                <li
                  key={t.label}
                  className="flex flex-col items-center gap-2 rounded-2xl bg-brand-50 px-2 py-4 text-center ring-1 ring-brand-100"
                >
                  <span className="text-brand-600 [&>svg]:size-6" aria-hidden>
                    {tradeIcons[t.icon]}
                  </span>
                  <span className="text-xs font-bold">{t.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Badge flottant */}
          <div className="absolute -bottom-7 -left-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-card-hover ring-1 ring-line xl:-left-8">
            <IconBadge className="ring-0">
              <Clock />
            </IconBadge>
            <div className="leading-tight">
              <p className="text-sm font-extrabold">Assistance 24/7</p>
              <p className="text-xs text-body">Signalez un incident via l’app</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
