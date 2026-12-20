import { ChevronRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Lightbox } from '../components/gallery/Lightbox'
import { MasonryGallery } from '../components/gallery/MasonryGallery'
import { Button } from '../components/ui/Button'
import { ClientLogo } from '../components/ui/ClientLogo'
import { Container } from '../components/ui/Container'
import { Eyebrow } from '../components/ui/Eyebrow'
import { SectionHeader } from '../components/ui/SectionHeader'
import { SmartLink } from '../components/ui/SmartLink'
import { quoteCta } from '../data/content'
import { clientWorks, photoGroups, realisationsPage as page } from '../data/realisations'
import { cn } from '../lib/cn'
import { getPhotos, type Photo } from '../lib/photos'
import { ClientCase } from '../sections/realisations/ClientCase'

type Filter = string // 'tous', 'entreprises' ou le slug d'un groupe de photos
type Viewer = { photos: Photo[]; index: number; title: string } | null

export function RealisationsPage() {
  const [filter, setFilter] = useState<Filter>('tous')
  const [viewer, setViewer] = useState<Viewer>(null)

  const works = useMemo(
    () =>
      clientWorks
        .map((c) => ({ ...c, photos: getPhotos(c.slug, c.name) }))
        .filter((c) => c.photos.length > 0),
    [],
  )
  const groups = useMemo(
    () =>
      photoGroups
        .map((g) => ({ ...g, photos: getPhotos(g.slug, g.label) }))
        .filter((g) => g.photos.length > 0),
    [],
  )
  const totalPhotos = [...works, ...groups].reduce((n, w) => n + w.photos.length, 0)

  useEffect(() => {
    document.title = `${page.title} — GCG Maintenance`
    return () => {
      document.title = 'GCG Maintenance — Global Service'
    }
  }, [])

  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: 'tous', label: 'Tous', count: works.length + groups.length },
    { id: 'entreprises', label: 'Entreprises', count: works.length },
    ...groups.map((g) => ({ id: g.slug, label: g.tab ?? g.label, count: g.photos.length })),
  ]
  const showCompanies = (filter === 'tous' || filter === 'entreprises') && works.length > 0
  const visibleGroups = groups.filter((g) => filter === 'tous' || filter === g.slug)

  return (
    <>
      {/* En-tête de page */}
      <section className="border-b border-line bg-surface pt-8 pb-10 md:pt-12 md:pb-14">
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
                {page.eyebrow}
              </li>
            </ol>
          </nav>
          <Eyebrow className="mb-3">{page.eyebrow}</Eyebrow>
          <h1 className="text-4xl font-bold tracking-tight text-body md:text-5xl lg:text-6xl">
            {page.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-body/80">{page.intro}</p>
          {totalPhotos > 0 && (
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {[
                { value: clientWorks.length, label: 'clients entreprises' },
                { value: totalPhotos, label: 'photos de chantiers' },
                { value: '24/7', label: 'assistance' },
              ].map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block text-3xl font-extrabold text-brand-500">{s.value}</span>
                    <span className="text-sm font-medium text-body/80">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </Container>
      </section>

      <Container className="py-10 md:py-16">
        {works.length === 0 && groups.length === 0 && (
          <p className="py-16 text-center text-lg text-body">Nos photos arrivent très bientôt.</p>
        )}

        {/* Logos : tous nos clients entreprises ; lien direct vers ceux qui ont des photos */}
        {clientWorks.length > 0 && (
          <nav aria-label="Nos clients entreprises" className="mb-10">
            <ul className="flex flex-wrap justify-center gap-3">
              {clientWorks.map((c) => {
                const tile =
                  'flex h-14 w-32 items-center justify-center rounded-2xl border border-line bg-white text-body shadow-sm sm:w-36'
                const logo = <ClientLogo name={c.name} logo={c.logo} ratio={c.ratio} base="36px" />
                return (
                  <li key={c.slug}>
                    {works.some((w) => w.slug === c.slug) ? (
                      <SmartLink
                        href={`#${c.slug}`}
                        onClick={() => setFilter((f) => (f === 'entreprises' ? f : 'tous'))}
                        className={cn(
                          tile,
                          'transition hover:-translate-y-0.5 hover:border-brand-200 hover:text-brand-500 hover:shadow-card focus-visible:ring-4 focus-visible:ring-brand-300/60 focus-visible:outline-none',
                        )}
                      >
                        {logo}
                      </SmartLink>
                    ) : (
                      <span className={tile} title={`${c.name} — photos à venir`}>
                        {logo}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>
        )}

        {/* Filtres */}
        {tabs.length > 2 && (
          <div
            role="group"
            aria-label="Filtrer les réalisations"
            className="sticky top-[4.5rem] z-30 mx-auto mb-10 flex w-fit max-w-full [scrollbar-width:none] gap-0.5 overflow-x-auto rounded-full border border-line bg-white/95 p-1 shadow-card backdrop-blur sm:gap-1 md:top-24"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={filter === t.id}
                onClick={() => setFilter(t.id)}
                className={cn(
                  'flex shrink-0 items-center gap-1 rounded-full px-3 py-2 text-[13px] font-bold whitespace-nowrap transition focus-visible:ring-4 focus-visible:ring-brand-300/60 focus-visible:outline-none sm:gap-2 sm:px-5 sm:text-sm',
                  filter === t.id
                    ? 'bg-brand-500 text-white shadow-brand'
                    : 'text-body hover:bg-brand-50',
                )}
              >
                {t.label}
                <span
                  className={cn(
                    'hidden rounded-full px-1.5 text-xs tabular-nums sm:inline',
                    filter === t.id ? 'bg-white/25' : 'bg-surface',
                  )}
                >
                  {t.count}
                </span>
              </button>
            ))}
          </div>
        )}

        {showCompanies && (
          <section aria-labelledby="entreprises-title" className="mb-16">
            <SectionHeader
              id="entreprises-title"
              eyebrow="Entreprises"
              title="Ils nous font confiance"
              className="mb-8"
            />
            <div className="flex flex-col gap-6 md:gap-8">
              {works.map((w) => (
                <ClientCase
                  key={w.slug}
                  {...w}
                  onOpen={(index) =>
                    setViewer({
                      photos: w.photos,
                      index,
                      title: w.title ? `${w.name} — ${w.title}` : w.name,
                    })
                  }
                />
              ))}
            </div>
          </section>
        )}

        {visibleGroups.map((g) => (
          <section
            key={g.slug}
            id={g.slug}
            aria-labelledby={`${g.slug}-title`}
            className="mb-16 scroll-mt-24"
          >
            <SectionHeader
              id={`${g.slug}-title`}
              eyebrow={g.label}
              title={g.title}
              className="mb-4"
            />
            <p className="mx-auto mb-8 max-w-2xl text-center text-lg text-balance text-body/80">
              {g.text}
            </p>
            <MasonryGallery
              photos={g.photos}
              onOpen={(index) =>
                setViewer({ photos: g.photos, index, title: `${g.label} — ${g.summary}` })
              }
            />
          </section>
        ))}

        {/* Appel à l'action */}
        <section className="relative overflow-hidden rounded-card bg-body px-6 py-12 text-center text-white sm:px-12 md:py-16">
          <div
            aria-hidden
            className="absolute -top-24 -right-24 size-72 rounded-full bg-brand-500/30 blur-3xl"
          />
          <h2 className="relative text-2xl font-extrabold md:text-4xl">{page.cta.title}</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-white/80">{page.cta.text}</p>
          <Button href={quoteCta.href} size="lg" withArrow className="relative mt-8">
            {quoteCta.label}
          </Button>
        </section>
      </Container>

      <Lightbox
        photos={viewer?.photos ?? []}
        index={viewer?.index ?? null}
        title={viewer?.title}
        onIndexChange={(index) => setViewer((v) => (v ? { ...v, index } : v))}
        onClose={() => setViewer(null)}
      />
    </>
  )
}
