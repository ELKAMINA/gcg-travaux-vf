import { hero, services, servicesIntro } from '../data/content'
import { Hero } from '../sections/Hero'
import { Projects } from '../sections/Projects'
import { Services } from '../sections/Services'

export function HomePage() {
  return (
    <>
      <Hero {...hero} />
      <Services {...servicesIntro} services={services} />
      <Projects />
    </>
  )
}
