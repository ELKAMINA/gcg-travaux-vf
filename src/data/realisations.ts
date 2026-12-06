import { clients } from './content'

/**
 * Page « Nos réalisations ».
 *
 * POUR AJOUTER VOS TRAVAUX :
 * 1. Déposez les photos dans `src/assets/realisations/<dossier>/` (un dossier par client,
 *    `particuliers` pour les travaux chez les particuliers). Rien d'autre à faire pour les photos.
 * 2. Nouveau client ? Ajoutez son logo dans `src/data/content.ts` (liste `clients`),
 *    créez son dossier de photos, puis ajoutez une ligne ci-dessous.
 * 3. `title` (intitulé du chantier), `sector` et `description` sont facultatifs.
 */
export type ClientWorkInfo = {
  /** Nom du dossier de photos et ancre de la page (/realisations#slug) */
  slug: string
  /** Intitulé du chantier, affiché comme titre du bloc (sinon : nom du client) */
  title?: string
  sector?: string
  description?: string
}

export const clientWorksInfo: ClientWorkInfo[] = [
  // Exemple : { slug: 'sagarbe', sector: 'Facility management', description: 'Maintenance des locaux…' },
  { slug: 'sagarbe', title: 'Travaux de rénovation de bureaux' },
  {
    slug: 'ugg',
    title:
      'Travaux de rénovation et révision annuelle de l’installation électrique et des issues de secours',
  },
  { slug: 'bluespace' },
  { slug: 'hoka' },
  { slug: 'deckers' },
  { slug: 'caixabank' },
]

export const realisationsPage = {
  eyebrow: 'Nos réalisations',
  title: 'Nos travaux réalisés',
  intro:
    'Maintenance, propreté et petits travaux : découvrez quelques-unes de nos interventions pour les entreprises et les particuliers.',
  particuliers: {
    eyebrow: 'Particuliers',
    title: 'Chez nos clients particuliers',
    text: 'Entretien, rénovation et plomberie : des interventions soignées, comme chez nous.',
  },
  cta: {
    title: 'Un projet ou un besoin de maintenance ?',
    text: 'Décrivez-nous votre besoin, nous vous répondons rapidement avec un devis.',
  },
}

/** Clients + infos de la page, assemblés (logo, nom, secteur…). */
export const clientWorks = clientWorksInfo.flatMap((info) => {
  const client = clients.find((c) => c.slug === info.slug)
  return client ? [{ ...client, ...info }] : []
})
