import { Images } from 'lucide-react'
import { BentoGallery } from '../../components/gallery/BentoGallery'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { ClientLogo } from '../../components/ui/ClientLogo'
import type { Photo } from '../../lib/photos'

export type ClientCaseProps = {
  slug: string
  name: string
  logo?: string
  ratio?: number
  title?: string
  sector?: string
  description?: string
  photos: Photo[]
  onOpen: (index: number) => void
}

/** Bloc « étude de cas » d'un client : logo, nom, infos et mosaïque de photos. */
export function ClientCase({
  slug,
  name,
  logo,
  ratio,
  title,
  sector,
  description,
  photos,
  onOpen,
}: ClientCaseProps) {
  return (
    <article
      id={slug}
      aria-labelledby={`${slug}-title`}
      className="scroll-mt-24 rounded-card border border-line bg-white p-4 shadow-card sm:p-6 lg:p-8"
    >
      <header className="mb-5 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 sm:gap-x-5 sm:gap-y-1.5">
          <div className="flex h-14 w-24 shrink-0 items-center justify-center rounded-2xl bg-surface text-body ring-1 ring-line sm:row-span-2 sm:h-20 sm:w-36">
            <ClientLogo name={name} logo={logo} ratio={ratio} base="44px" decorative />
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:self-end">
            <Badge variant="soft">Entreprise</Badge>
            <span className="text-sm font-semibold text-body/80">
              {title ? name : sector}
              {title && sector && <span className="font-medium text-body/60"> · {sector}</span>}
            </span>
          </div>
          <h3
            id={`${slug}-title`}
            className="col-span-2 text-xl font-extrabold text-balance text-body sm:col-span-1 sm:col-start-2 sm:self-start sm:text-2xl"
          >
            {title ?? name}
          </h3>
        </div>
        <Button
          variant="outline"
          size="sm"
          icon={<Images />}
          onClick={() => onOpen(0)}
          className="self-start sm:self-auto"
        >
          Voir les {photos.length} photos
        </Button>
      </header>
      {description && <p className="mb-5 max-w-3xl leading-relaxed text-body">{description}</p>}
      <BentoGallery photos={photos} onOpen={onOpen} />
    </article>
  )
}
