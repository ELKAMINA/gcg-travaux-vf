import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProjectCard } from './ProjectCard'

const meta = {
  title: 'Cartes/ProjectCard',
  component: ProjectCard,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    title: 'Sagarbe',
    description: 'Description du projet',
    image: 'https://picsum.photos/seed/pg-0/600/450',
  },
  argTypes: { variant: { control: 'inline-radio', options: ['overlay', 'classic'] } },
  decorators: [
    (Story) => (
      <div className="w-[360px]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProjectCard>

export default meta
type Story = StoryObj<typeof meta>

export const Overlay: Story = {}
export const OverlayAvecCategorie: Story = { args: { category: 'Rénovation' } }
export const Classique: Story = { args: { variant: 'classic' } }
export const ClassiqueAvecCategorie: Story = {
  args: { variant: 'classic', category: 'Maintenance' },
}
