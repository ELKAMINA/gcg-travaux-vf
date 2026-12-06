import type { Meta, StoryObj } from '@storybook/react-vite'
import { clients, navLinks, quoteCta } from '../../data/content'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

const meta = {
  title: 'Layout/Navbar',
  component: Navbar,
  parameters: { layout: 'fullscreen' },
  args: { links: navLinks, cta: quoteCta },
} satisfies Meta<typeof Navbar>

export default meta
type Story = StoryObj<typeof meta>

export const Bureau: Story = {}
export const Mobile: Story = { globals: { viewport: { value: 'mobile1' } } }
export const PiedDePage: Story = { render: () => <Footer clients={clients} /> }
