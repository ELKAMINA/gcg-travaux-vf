import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContactForm } from './ContactForm'

const services = ['Maintenance', 'Plomberie', 'Rénovation / travaux', 'Autre demande']
const wait = () => new Promise<void>((r) => setTimeout(r, 1200))

const meta = {
  title: 'Formulaires/ContactForm',
  component: ContactForm,
  parameters: { layout: 'padded' },
  args: { services, onSubmitRequest: wait },
} satisfies Meta<typeof ContactForm>
export default meta
type Story = StoryObj<typeof meta>

/** Envoi simulé (1,2 s) puis message de confirmation. Aucun e-mail n'est envoyé depuis Storybook. */
export const Default: Story = {}

/** Simule une panne réseau : le message d'erreur s'affiche. */
export const ErreurEnvoi: Story = {
  args: {
    onSubmitRequest: async () => {
      await wait()
      throw new Error('réseau')
    },
  },
}
