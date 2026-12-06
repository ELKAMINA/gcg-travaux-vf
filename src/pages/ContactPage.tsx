import { useEffect } from 'react'
import { ChevronRight, Clock, Mail, Phone } from 'lucide-react'
import { ContactForm } from '../components/forms/ContactForm'
import { Container } from '../components/ui/Container'
import { Eyebrow } from '../components/ui/Eyebrow'
import { IconBadge } from '../components/ui/IconBadge'
import { SmartLink } from '../components/ui/SmartLink'
import { contact, services } from '../data/content'

const serviceOptions = [...services.map((s) => s.title), 'Rénovation / travaux', 'Autre demande']

const steps = [
  { title: 'Vous décrivez votre besoin', text: 'En quelques lignes, via le formulaire.' },
  {
    title: 'Nous vous recontactons',
    text: 'Pour préciser la demande et, si besoin, visiter les lieux.',
  },
  { title: 'Vous recevez votre devis', text: 'Détaillé et sans engagement.' },
]

/** Page « Demander un devis » : coordonnées, déroulé et formulaire. */
export function ContactPage() {
  useEffect(() => {
    document.title = 'Demander un devis — GCG Maintenance'
    return () => {
      document.title = 'GCG Maintenance — Global Service'
    }
  }, [])

  const channels = [
    { icon: <Phone />, label: 'Téléphone', value: contact.phone, href: contact.phoneHref },
    { icon: <Mail />, label: 'E-mail', value: contact.email, href: `mailto:${contact.email}` },
    { icon: <Clock />, label: 'Disponibilité', value: contact.availability },
  ]

  return (
    <section className="bg-surface pt-8 pb-14 md:pt-12 md:pb-24">
      <Container>
        <nav aria-label="Fil d'Ariane" className="mb-6 text-sm">
          <ol className="flex items-center gap-1.5 text-body/70">
            <li>
              <SmartLink href="/" className="rounded hover:text-brand-500">
                Accueil
              </SmartLink>
            </li>
            <ChevronRight className="size-4" aria-hidden />
            <li aria-current="page" className="font-semibold text-body">
              Demander un devis
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div>
            <Eyebrow className="mb-3">Contact</Eyebrow>
            <h1 className="text-4xl font-bold tracking-tight text-balance text-body md:text-5xl">
              Parlons de votre projet
            </h1>
            <p className="mt-4 text-lg text-body/80">
              Maintenance, nettoyage, plomberie ou rénovation : décrivez-nous votre besoin, nous
              vous répondons rapidement avec un devis adapté.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {channels.map((c) => {
                const inner = (
                  <>
                    <IconBadge className="ring-0">{c.icon}</IconBadge>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-wide text-body/70 uppercase">
                        {c.label}
                      </span>
                      <span className="block font-bold break-words text-body">{c.value}</span>
                    </span>
                  </>
                )
                const box =
                  'flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-line shadow-sm'
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a
                        href={c.href}
                        className={`${box} transition hover:-translate-y-0.5 hover:shadow-card hover:ring-brand-200 focus-visible:ring-4 focus-visible:ring-brand-300/60 focus-visible:outline-none`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={box}>{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>

            <ol className="mt-10 hidden space-y-5 lg:block">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span
                    aria-hidden
                    className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-brand-500 font-extrabold text-brand-600"
                  >
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-bold text-body">{s.title}</span>
                    <span className="text-sm text-body/75">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <ContactForm services={serviceOptions} />
        </div>
      </Container>
    </section>
  )
}
