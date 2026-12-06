import { Mail, Phone } from 'lucide-react'
import { contact } from '../../data/content'
import { LogoMarquee, type LogoItem } from '../ui/LogoMarquee'

export type FooterProps = { clients: LogoItem[] }

export function Footer({ clients }: FooterProps) {
  return (
    <footer id="contact" className="bg-brand-500 py-12 text-body md:py-24">
      <div className="flex flex-col items-center gap-8 md:gap-10">
        <h2 className="px-4 text-center text-lg font-extrabold sm:text-xl">
          Ils nous ont fait confiance
        </h2>
        <LogoMarquee items={clients} className="py-2" />
        <ul className="flex flex-col items-center gap-3 px-4 font-semibold sm:flex-row sm:gap-8">
          <li>
            <a
              href={contact.phoneHref}
              className="inline-flex items-center gap-2 rounded hover:underline focus-visible:ring-4 focus-visible:ring-white/60 focus-visible:outline-none"
            >
              <Phone aria-hidden className="size-4" /> {contact.phone}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded break-all hover:underline focus-visible:ring-4 focus-visible:ring-white/60 focus-visible:outline-none"
            >
              <Mail aria-hidden className="size-4 shrink-0" /> {contact.email}
            </a>
          </li>
        </ul>
        <p className="text-sm font-medium">© {new Date().getFullYear()} — Tous droits réservés</p>
      </div>
    </footer>
  )
}
