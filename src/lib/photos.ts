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

/** Photos d'un dossier de `src/assets/realisations/`, avec un texte alternatif. */
export function getPhotos(folder: string, label: string): Photo[] {
  const urls = (byFolder.get(folder) ?? []).map((entry) => entry.split('|')[1])
  return urls.map((src, i) => ({ src, alt: `${label} — photo ${i + 1} sur ${urls.length}` }))
}
