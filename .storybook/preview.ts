import type { Preview } from '@storybook/react-vite'
import '../src/styles/index.css'

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: { matchers: { color: /(background|color)$/i } },
    backgrounds: {
      options: {
        light: { name: 'Blanc', value: '#ffffff' },
        surface: { name: 'Surface', value: '#f7f9f6' },
        dark: { name: 'Sombre', value: '#0b1220' },
        brand: { name: 'Vert', value: '#6ba34f' },
      },
    },
    a11y: { test: 'todo' },
    options: {
      storySort: {
        order: ['Introduction', 'Fondations', 'UI', 'Cartes', 'Layout', 'Sections', 'Pages'],
      },
    },
  },
  initialGlobals: { backgrounds: { value: 'light' } },
}
export default preview
