import { Button } from '../components/ui/Button'
import { Logo } from '../components/ui/Logo'

export type HeroProps = {
  title: string
  subtitle: string
  background: string
}

export function Hero({ title, subtitle, background }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[min(600px,calc(100svh-4rem))] items-center justify-center overflow-hidden bg-ink bg-cover bg-center text-white sm:min-h-[480px] md:min-h-[60vh]"
      style={{ backgroundImage: `url("${background}")` }}
    >
      <div className="absolute inset-0 bg-black/55" />
      <div className="relative z-10 flex flex-col items-center px-4 py-16 text-center md:px-16">
        <Logo variant="full" framed className="mb-6 w-28 animate-fade-up sm:w-32 md:mb-8 md:w-40" />
        <h1 className="mb-6 max-w-5xl animate-fade-up text-2xl leading-snug font-extrabold tracking-tight text-balance sm:text-3xl md:text-4xl lg:text-5xl lg:leading-tight">
          {title}
        </h1>
        <p className="mb-8 max-w-prose animate-fade-up text-[15px] text-balance text-gray-300 [animation-delay:120ms] sm:text-base lg:max-w-none">
          {subtitle}
        </p>
        <div className="flex w-full max-w-xs animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:w-auto sm:max-w-none sm:flex-row sm:gap-4">
          <Button href="#services" size="lg" withArrow>
            Nos services
          </Button>
          <Button href="#projects" size="lg" variant="light">
            Nos travaux réalisés
          </Button>
        </div>
      </div>
    </section>
  )
}
