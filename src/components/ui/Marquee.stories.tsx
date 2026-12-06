import type { Meta, StoryObj } from '@storybook/react-vite'
import { Marquee } from './Marquee'

const meta = {
  title: 'UI/Marquee',
  component: Marquee,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  globals: { backgrounds: { value: 'brand' } },
  args: { items: ['Sagarbe', 'UGG', 'Bluespace', 'Hoka', 'Deckers'] },
  decorators: [
    (Story) => (
      <div className="py-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Marquee>

export default meta
export const Default: StoryObj<typeof meta> = {}
