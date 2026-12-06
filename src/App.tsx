import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import {
  clients,
  hero,
  navLinks,
  projects,
  quoteCta,
  services,
  servicesIntro,
} from './data/content'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Services } from './sections/Services'

export default function App() {
  return (
    <>
      <Navbar links={navLinks} cta={quoteCta} />
      <main>
        <Hero {...hero} />
        <Services {...servicesIntro} services={services} />
        <Projects projects={projects} />
      </main>
      <Footer clients={clients} />
    </>
  )
}
