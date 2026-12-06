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
  {
    slug: 'hoka',
    title:
      'Travaux de nettoyage des sols avec des machines professionnelles et traitement des sofas',
  },
  { slug: 'caixabank', title: 'Travaux de rénovation des bureaux et des sanitaires' },
]

export const realisationsPage = {
  eyebrow: 'Nos réalisations',
  title: 'Nos travaux réalisés',
  intro:
    'Maintenance, propreté et petits travaux : découvrez quelques-unes de nos interventions pour les entreprises et les particuliers.',
  cta: {
    title: 'Un projet ou un besoin de maintenance ?',
    text: 'Décrivez-nous votre besoin, nous vous répondons rapidement avec un devis.',
  },
}

/**
 * Groupes de photos sans logo client, affichés après les entreprises.
 * Dossier : `src/assets/realisations/<slug>/`. Un groupe sans photo est masqué.
 */
export type PhotoGroup = {
  slug: string
  /** Libellé court : filtre, carte d'accueil, visionneuse */
  label: string
  /** Libellé du filtre, si plus court que `label` */
  tab?: string
  /** Badge de la carte d'accueil */
  category: string
  /** Sous-titre de la carte d'accueil (avant le nombre de photos) */
  summary: string
  title: string
  text: string
}

export const photoGroups: PhotoGroup[] = [
  {
    slug: 'particuliers',
    label: 'Particuliers',
    category: 'Particulier',
    summary: 'Rénovation d’appartement',
    title: 'Chez nos clients particuliers',
    text: 'Salle de bain, peinture, sols et menuiseries : un appartement rénové de A à Z, avant et après.',
  },
  {
    slug: 'renovation',
    label: 'Rénovation générale',
    tab: 'Rénovation',
    category: 'Travaux',
    summary: 'Maçonnerie, réseaux et cloisons',
    title: 'Rénovation générale',
    text: 'Montage de murs et de cloisons, reprise de fondations, pose de canalisations : des chantiers menés de bout en bout.',
  },
]

/** Clients + infos de la page, assemblés (logo, nom, secteur…). */
export const clientWorks = clientWorksInfo.flatMap((info) => {
  const client = clients.find((c) => c.slug === info.slug)
  return client ? [{ ...client, ...info }] : []
})
