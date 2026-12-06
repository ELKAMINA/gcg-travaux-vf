/**
 * Optimise les photos de réalisations : `npm run photos`
 *
 * Pour chaque image de src/assets/realisations/ (jpg, jpeg, png, heic…) :
 * - redimensionne à 1600 px maximum (côté le plus long), en respectant l'orientation du téléphone ;
 * - convertit en WebP qualité 80 (souvent 10 à 20 fois plus léger) ;
 * - supprime l'original une fois la version WebP créée.
 * Les fichiers déjà en .webp de moins de 1600 px sont laissés tels quels.
 */
import { readdir, rename, rm, stat } from 'node:fs/promises'
import { extname, join } from 'node:path'
import sharp from 'sharp'

const ROOT = new URL('../src/assets/realisations/', import.meta.url).pathname
const MAX = 1600
const exts = new Set(['.jpg', '.jpeg', '.png', '.heic', '.heif', '.tif', '.tiff', '.webp', '.avif'])

let done = 0
let saved = 0
for (const folder of await readdir(ROOT)) {
  const dir = join(ROOT, folder)
  if (!(await stat(dir)).isDirectory()) continue
  for (const name of await readdir(dir)) {
    const ext = extname(name).toLowerCase()
    if (!exts.has(ext)) continue
    const file = join(dir, name)
    const meta = await sharp(file).metadata()
    if (ext === '.webp' && Math.max(meta.width ?? 0, meta.height ?? 0) <= MAX) continue
    const before = (await stat(file)).size
    const out = join(dir, name.slice(0, -ext.length) + '.webp')
    const tmp = out + '.tmp'
    await sharp(file)
      .rotate()
      .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(tmp)
    await rm(file)
    await rename(tmp, out)
    const after = (await stat(out)).size
    done++
    saved += before - after
    console.log(
      `✓ ${folder}/${name} → ${Math.round(before / 1024)} Ko → ${Math.round(after / 1024)} Ko`,
    )
  }
}
console.log(
  done
    ? `\n${done} photo(s) optimisée(s), ${Math.round(saved / 1024 / 1024)} Mo économisés.`
    : 'Rien à optimiser.',
)
