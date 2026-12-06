import type { Meta, StoryObj } from '@storybook/react-vite'
import { Logo } from './Logo'

const meta = {
  title: 'UI/Logo',
  component: Logo,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['header', 'full'] },
    tone: { control: 'inline-radio', options: ['dark', 'light'] },
  },
} satisfies Meta<typeof Logo>

export default meta
type Story = StoryObj<typeof meta>

/** Dans la barre de navigation : emblème + nom en texte, cliquable. */
export const Header: Story = { args: { variant: 'header', href: '#home' } }

/** Logo complet sur fond clair. */
export const Complet: Story = { args: { variant: 'full', className: 'w-56' } }

/** Version claire, fond transparent, avec slogan et pictogrammes : pour le hero et les fonds sombres. */
export const CompletClair: Story = {
  args: { variant: 'full', tone: 'light', className: 'w-72' },
  globals: { backgrounds: { value: 'dark' } },
}

/** Logo complet encadré, pour le hero ou tout fond photo/sombre. */
export const CompletEncadre: Story = {
  args: { variant: 'full', framed: true, className: 'w-40' },
  globals: { backgrounds: { value: 'dark' } },
}
