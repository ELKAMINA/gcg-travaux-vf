import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { getPhotos } from '../../lib/photos'
import { BentoGallery } from './BentoGallery'
import { Lightbox } from './Lightbox'
import { MasonryGallery } from './MasonryGallery'

const photos = getPhotos('caixabank', 'Exemple')

function WithLightbox({ count, masonry }: { count: number; masonry?: boolean }) {
  const [index, setIndex] = useState<number | null>(null)
  const list = photos.slice(0, count)
  return (
    <div className="mx-auto max-w-5xl p-6">
      {masonry ? (
        <MasonryGallery photos={list} onOpen={setIndex} initial={6} />
      ) : (
        <BentoGallery photos={list} onOpen={setIndex} />
      )}
      <Lightbox
        photos={list}
        index={index}
        title="Exemple"
        onIndexChange={setIndex}
        onClose={() => setIndex(null)}
      />
    </div>
  )
}

const meta = {
  title: 'Galerie/Mosaïque et visionneuse',
  component: WithLightbox,
  parameters: { layout: 'fullscreen' },
  args: { count: 16 },
  argTypes: { count: { control: { type: 'range', min: 1, max: 16 } } },
} satisfies Meta<typeof WithLightbox>

export default meta
type Story = StoryObj<typeof meta>

/** Plus de 5 photos : la dernière vignette indique « +N ». */
export const Mosaique16Photos: Story = {}
export const Mosaique3Photos: Story = { args: { count: 3 } }
export const Mosaique4Photos: Story = { args: { count: 4 } }
export const Colonnes: Story = { args: { masonry: true } }
