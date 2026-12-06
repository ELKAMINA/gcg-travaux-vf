import type { Meta, StoryObj } from '@storybook/react-vite'
import App from '../App'
import { hero, projects, services, servicesIntro } from '../data/content'
import { Hero } from './Hero'
import { Projects } from './Projects'
import { Services } from './Services'

const meta = {
  title: 'Sections',
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const HeroSection: Story = { name: 'Hero', render: () => <Hero {...hero} /> }
export const ServicesSection: Story = {
  name: 'Services',
  render: () => <Services {...servicesIntro} services={services} />,
}
export const ProjetsOverlay: Story = { render: () => <Projects projects={projects} /> }
export const ProjetsClassique: Story = {
  render: () => <Projects projects={projects} cardVariant="classic" />,
}
export const PageComplete: Story = { name: 'Page complète', render: () => <App /> }
export const PageMobile: Story = {
  name: 'Page complète — mobile',
  render: () => <App />,
  globals: { viewport: { value: 'mobile2' } },
}
export const PageTablette: Story = {
  name: 'Page complète — tablette',
  render: () => <App />,
  globals: { viewport: { value: 'tablet' } },
}
