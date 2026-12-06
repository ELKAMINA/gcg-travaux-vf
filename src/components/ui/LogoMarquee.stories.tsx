import type { Meta, StoryObj } from '@storybook/react-vite'
import { clients } from '../../data/content'
import { LogoMarquee } from './LogoMarquee'

const meta = {
  title: 'UI/LogoMarquee',
  component: LogoMarquee,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  globals: { backgrounds: { value: 'brand' } },
  args: { items: clients },
  decorators: [
    (Story) => (
      <div className="py-10 text-body">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LogoMarquee>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Lent: Story = { args: { secondsPerItem: 9 } }
export const SurFondBlanc: Story = { globals: { backgrounds: { value: 'light' } } }
