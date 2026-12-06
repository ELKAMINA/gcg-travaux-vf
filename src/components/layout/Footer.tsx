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
        <p className="text-sm font-medium">© {new Date().getFullYear()} — Tous droits réservés</p>
      </div>
    </footer>
  )
}
