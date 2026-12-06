import type { Meta, StoryObj } from '@storybook/react-vite'
import { Wrench } from 'lucide-react'
import { ServiceCard } from './ServiceCard'

const meta = {
  title: 'Cartes/ServiceCard',
  component: ServiceCard,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    title: 'Maintenance',
    description:
      'Notre équipe assure la maintenance complète de vos locaux, qu’il s’agisse de bureaux, commerces ou espaces collectifs.',
    image: '/maintenance.webp',
    icon: <Wrench />,
  },
  argTypes: { icon: { control: false } },
  decorators: [
    (Story) => (
      <div className="max-w-xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ServiceCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const AvecLien: Story = { args: { href: '#services' } }
export const TexteLong: Story = {
  args: {
    title: 'Application & Assistance 24/7',
    image: '/assistance.webp',
    description:
      'Nous mettons à votre disposition une application intuitive permettant de déclarer instantanément tout incident (panne électrique, fuite d’eau, problème technique, besoin de nettoyage urgent, etc.).',
  },
}
