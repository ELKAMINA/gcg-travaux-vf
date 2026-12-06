import type { Preview } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import '../src/styles/index.css'

const preview: Preview = {
  // Les composants qui utilisent des liens internes ont besoin d'un routeur
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: 'centered',
    controls: { matchers: { color: /(background|color)$/i } },
    backgrounds: {
      options: {
        light: { name: 'Blanc', value: '#ffffff' },
        surface: { name: 'Surface', value: '#f7f9f6' },
        dark: { name: 'Sombre', value: '#0b1220' },
        brand: { name: 'Vert', value: '#679c46' },
      },
    },
    a11y: { test: 'todo' },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Fondations',
          'UI',
          'Cartes',
          'Galerie',
          'Formulaires',
          'Layout',
          'Sections',
          'Pages',
        ],
      },
    },
  },
  initialGlobals: { backgrounds: { value: 'light' } },
}
export default preview
