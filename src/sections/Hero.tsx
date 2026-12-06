import { Check } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { Logo } from '../components/ui/Logo'

export type HeroProps = {
  tagline: string
  title: string
  titleHighlight?: string
  subtitle: string
  highlights: readonly string[]
  background: string
}

/** Met en vert la partie `highlight` du titre, si elle s'y trouve. */
function HighlightedTitle({ title, highlight }: { title: string; highlight?: string }) {
  const i = highlight ? title.indexOf(highlight) : -1
  if (!highlight || i < 0) return <>{title}</>
  return (
    <>
      {title.slice(0, i)}
      <span className="text-brand-500">{highlight}</span>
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
          <p className="inline-flex animate-fade-up items-center gap-2.5 rounded-2xl bg-white/10 py-1.5 pr-4 pl-1.5 text-xs font-semibold text-white/90 ring-1 ring-white/20 backdrop-blur sm:rounded-full sm:text-sm lg:hidden">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white p-1">
              <img src="/logo-gcg-mark.webp" alt="" width={300} height={180} className="w-full" />
            </span>
            {tagline}
          </p>

          <h1 className="mt-6 animate-fade-up text-[26px] leading-snug font-extrabold tracking-tight text-pretty [animation-delay:80ms] sm:text-3xl md:text-4xl lg:mt-0 lg:text-5xl lg:leading-[1.12] xl:text-[54px]">
            <HighlightedTitle title={title} highlight={titleHighlight} />
          </h1>

          <p className="mt-5 animate-fade-up text-base text-white/80 [animation-delay:160ms] md:text-lg">
            {subtitle}
          </p>

          <div className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:flex-row sm:gap-4">
            <Button href="#services" size="lg" withArrow>
              Nos services
            </Button>
            <Button href="/realisations" size="lg" variant="light">
              Nos travaux réalisés
            </Button>
          </div>

          <ul className="mt-8 flex animate-fade-up flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/85 [animation-delay:320ms]">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span className="flex size-5 items-center justify-center rounded-full bg-brand-500/20 text-brand-500">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Logo version claire, fond transparent : ordinateur uniquement */}
        <div className="relative hidden animate-fade-up justify-center [animation-delay:200ms] lg:flex">
          <div
            aria-hidden
            className="absolute inset-[12%] -z-10 rounded-full bg-brand-500/25 blur-3xl"
          />
          <Logo
            variant="full"
            tone="light"
            className="w-full max-w-[340px] drop-shadow-2xl xl:max-w-[380px]"
          />
        </div>
      </Container>
    </section>
  )
}
