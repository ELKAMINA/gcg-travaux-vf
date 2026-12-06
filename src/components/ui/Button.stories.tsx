import type { Meta, StoryObj } from '@storybook/react-vite'
import { Phone } from 'lucide-react'
import { Button } from './Button'

const meta = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Demander un devis' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'light', 'outline', 'link'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const AvecFleche: Story = { args: { withArrow: true, children: 'Nos services' } }
export const AvecIcone: Story = { args: { icon: <Phone />, children: 'Nous appeler' } }
export const Outline: Story = { args: { variant: 'outline' } }
export const Light: Story = {
  args: { variant: 'light', children: 'Nos travaux réalisés' },
  globals: { backgrounds: { value: 'dark' } },
}
export const Link: Story = { args: { variant: 'link', withArrow: true, children: 'Voir tous' } }
export const Desactive: Story = { args: { disabled: true } }
export const EnLien: Story = { args: { href: '#services', children: 'Rendu en <a>' } }

export const Tailles: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Button {...args} size="sm" />
      <Button {...args} size="md" />
      <Button {...args} size="lg" />
    </div>
  ),
}
