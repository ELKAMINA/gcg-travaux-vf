import { Marquee } from '../ui/Marquee'

export type FooterProps = { clients: string[] }

export function Footer({ clients }: FooterProps) {
  return (
    <footer id="contact" className="bg-brand-500 py-12 text-white md:py-24">
      <div className="flex flex-col items-center gap-6">
        <h2 className="px-4 text-center text-lg font-extrabold sm:text-xl">
          Ils nous ont fait confiance
        </h2>
        <Marquee items={clients} />
        <p className="text-sm text-white/80">© {new Date().getFullYear()} — Tous droits réservés</p>
      </div>
    </footer>
  )
}
