import type { Meta, StoryObj } from '@storybook/react-vite'
import { RealisationsPage } from './RealisationsPage'

const meta = {
  title: 'Pages/Réalisations',
  component: RealisationsPage,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof RealisationsPage>

export default meta
type Story = StoryObj<typeof meta>

export const Bureau: Story = {}
export const Mobile: Story = { globals: { viewport: { value: 'mobile2' } } }
