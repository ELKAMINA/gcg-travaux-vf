import type { Meta, StoryObj } from '@storybook/react-vite'
import { Eyebrow } from './Eyebrow'
import { IconBadge } from './IconBadge'
import { SectionHeader } from './SectionHeader'
import { Badge } from './Badge'
import { Button } from './Button'
import { Wrench } from 'lucide-react'

const meta = {
  title: 'UI/SectionHeader',
  component: SectionHeader,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { eyebrow: 'Services', title: 'Services globaux et solutions sur mesure' },
} satisfies Meta<typeof SectionHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Centre: Story = {}
export const CentreAvecBadge: Story = {
  args: { aside: <Badge pulse>24/7 • Assistance</Badge> },
}
export const Split: Story = {
  args: {
    eyebrow: 'Projets réalisés',
    title: 'Nos récentes réalisations',
    align: 'split',
    aside: (
      <Button variant="link" withArrow href="#">
        Voir tous
      </Button>
    ),
  },
}

export const Atomes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Eyebrow>Sur-titre</Eyebrow>
      <IconBadge>
        <Wrench />
      </IconBadge>
      <IconBadge size="lg">
        <Wrench />
      </IconBadge>
    </div>
  ),
}
