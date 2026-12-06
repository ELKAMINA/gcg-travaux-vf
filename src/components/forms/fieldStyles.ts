import { cn } from '../../lib/cn'

/** Style commun des champs : 48 px de haut, bordure claire, anneau vert au focus, rouge en erreur. */
export const controlClass = cn(
  'w-full rounded-xl border border-line bg-white px-4 text-base text-body shadow-sm transition',
  'placeholder:text-body/45 hover:border-brand-300',
  'focus:border-brand-500 focus:ring-4 focus:ring-brand-300/40 focus:outline-none',
  'aria-[invalid=true]:border-red-600 aria-[invalid=true]:focus:ring-red-200',
)

/** Attributs d'accessibilité à poser sur le contrôle d'un `Field`. */
export function fieldA11y(id: string, error?: string, hint?: string) {
  return {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
  }
}
