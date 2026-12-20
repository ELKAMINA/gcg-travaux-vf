import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from './Badge'

const meta = {
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { children: '24/7 • Assistance' },
  argTypes: { variant: { control: 'inline-radio', options: ['solid', 'soft', 'glass'] } },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Solid: Story = {}
export const AvecPulsation: Story = { args: { pulse: true } }
export const Soft: Story = { args: { variant: 'soft', children: 'Rénovation' } }
export const Glass: Story = {
  args: { variant: 'glass', children: 'Maintenace' },
  globals: { backgrounds: { value: 'dark' } },
}
