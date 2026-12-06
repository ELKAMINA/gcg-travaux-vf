import { Route, Routes } from 'react-router'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ScrollManager } from './components/layout/ScrollManager'
import { clients, navLinks, quoteCta } from './data/content'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { RealisationsPage } from './pages/RealisationsPage'

export default function App() {
  return (
    <>
      <ScrollManager />
      <Navbar links={navLinks} cta={quoteCta} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/realisations" element={<RealisationsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer clients={clients} />
    </>
  )
}
