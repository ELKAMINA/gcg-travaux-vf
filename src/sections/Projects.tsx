import { ProjectCard } from '../components/cards/ProjectCard'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeader } from '../components/ui/SectionHeader'
import type { Project } from '../data/content'

export type ProjectsProps = {
  projects: Project[]
  cardVariant?: 'overlay' | 'classic'
}

export function Projects({ projects, cardVariant = 'overlay' }: ProjectsProps) {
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
            <Button href="#projects" variant="link" withArrow>
              Voir tous
            </Button>
          }
        />
        {/* Mobile : carrousel horizontal à faire glisser. Dès 640 px : grille. */}
        <ul
          aria-label="Projets"
          className="-mx-4 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-4 overflow-x-auto px-4 pt-2 pb-6 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((p, i) => (
            <li key={`${p.title}-${i}`} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <ProjectCard {...p} variant={cardVariant} className="h-full" />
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
