/**
 * Chargement automatique des photos de réalisations.
 *
 * Il suffit de déposer les images dans `src/assets/realisations/<dossier>/`
 * (jpg, jpeg, png, webp ou avif). Elles sont triées par nom de fichier :
 * 01.jpg, 02.jpg… ou n'importe quel nom. La première sert de photo de couverture.
 */
const files = import.meta.glob<string>(
  '../assets/realisations/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true, query: '?url', import: 'default' },
)

export type Photo = { src: string; alt: string }

const byFolder = new Map<string, string[]>()
for (const [path, url] of Object.entries(files)) {
  const folder = path.split('/').at(-2)!
  byFolder.set(folder, [...(byFolder.get(folder) ?? []), path + '|' + url])
}
const collator = new Intl.Collator('fr', { numeric: true })
for (const [folder, list] of byFolder) byFolder.set(folder, list.sort(collator.compare))

/**
 * Photos d'exemple tant que le dossier est vide, uniquement pendant le développement
 * (npm run dev) et dans Storybook. Jamais sur le site en ligne.
 */
export const showExamplePhotos =
  import.meta.env.DEV || import.meta.env.VITE_PHOTOS_EXEMPLE === 'true'

const exampleCounts: Record<string, number> = {
  sagarbe: 8,
  ugg: 5,
  bluespace: 16,
  hoka: 3,
  deckers: 4,
  caixabank: 12,
  particuliers: 14,
  renovation: 6,
}

function examples(folder: string): string[] {
  const count = exampleCounts[folder] ?? 6
  const sizes = ['1200/800', '800/1100', '1200/900', '900/1200', '1200/750']
  return Array.from(
    { length: count },
    (_, i) => `https://picsum.photos/seed/gcg-${folder}-${i}/${sizes[i % sizes.length]}`,
  )
}

/** Photos d'un dossier de `src/assets/realisations/`, avec un texte alternatif. */
export function getPhotos(folder: string, label: string): Photo[] {
  const real = (byFolder.get(folder) ?? []).map((entry) => entry.split('|')[1])
  const urls = real.length > 0 ? real : showExamplePhotos ? examples(folder) : []
  return urls.map((src, i) => ({ src, alt: `${label} — photo ${i + 1} sur ${urls.length}` }))
}
