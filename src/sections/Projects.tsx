import { ProjectCard } from '../components/cards/ProjectCard'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeader } from '../components/ui/SectionHeader'
import { clientWorks, photoGroups } from '../data/realisations'
import { getPhotos } from '../lib/photos'

export type ProjectsProps = {
  cardVariant?: 'overlay' | 'classic'
  /** Nombre maximum de cartes sur l'accueil */
  max?: number
}

/** Aperçu des réalisations sur l'accueil : une carte par client, vers la page /realisations. */
export function Projects({ cardVariant = 'overlay', max = 6 }: ProjectsProps) {
  const clientCards = clientWorks.map((c) => {
    const photos = getPhotos(c.slug, c.name)
    return {
      key: c.slug,
      hasPhotos: photos.length > 0,
      title: c.name,
      description: photos.length
        ? [c.title, `${photos.length} photos`].filter(Boolean).join(' · ')
        : 'Photos à venir',
      image: photos[0]?.src,
      logo: c,
      category: 'Entreprise',
      href: `/realisations#${c.slug}`,
    }
  })
  const groupCards = photoGroups.flatMap((g) => {
    const photos = getPhotos(g.slug, g.label)
    return photos.length
      ? [
          {
            key: g.slug,
            hasPhotos: true,
            title: g.label,
            description: `${g.summary} · ${photos.length} photos`,
            image: photos[0].src,
            logo: undefined,
            category: g.category,
            href: `/realisations#${g.slug}`,
          },
        ]
      : []
  })
  // Ordre : clients avec photos, puis particuliers / rénovation, puis clients « photos à venir ».
  const cards = [
    ...clientCards.filter((c) => c.hasPhotos),
    ...groupCards,
    ...clientCards.filter((c) => !c.hasPhotos),
  ].slice(0, max)

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="bg-surface py-12 sm:py-16 md:py-24"
    >
      <Container>
        <SectionHeader
          id="projects-title"
          eyebrow="Projets réalisés"
          title="Nos récentes réalisations"
          align="split"
          aside={
            <Button href="/realisations" variant="link" withArrow>
              Voir tous
            </Button>
          }
        />
        {/* Mobile : carrousel horizontal à faire glisser. Dès 640 px : grille. */}
        <ul
          aria-label="Projets"
          className="-mx-4 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-4 overflow-x-auto px-4 pt-2 pb-6 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        >
          {cards.map(({ key, ...card }) => (
            <li key={key} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <ProjectCard {...omitHasPhotos(card)} variant={cardVariant} className="h-full" />
            </li>
          ))}
        </ul>
        <p className="text-center text-sm text-body sm:hidden" aria-hidden>
          Faites glisser pour voir plus →
        </p>
      </Container>
    </section>
  )
}

function omitHasPhotos<T extends { hasPhotos: boolean }>(card: T): Omit<T, 'hasPhotos'> {
  const rest: Partial<T> = { ...card }
  delete rest.hasPhotos
  return rest as Omit<T, 'hasPhotos'>
}
