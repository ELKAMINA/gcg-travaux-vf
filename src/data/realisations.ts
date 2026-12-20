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
    title: 'Fermeture définitive du magasin et remise au propriétaire dans l’état initial',
  },
  {
    slug: 'hoka',
    title:
      'Travaux de nettoyage des sols avec des machines professionnelles et traitement des sofas',
  },
  { slug: 'caixabank', title: 'Travaux de rénovation des bureaux et des sanitaires' },
  // Photos à venir : logo affiché en haut de la page, bloc complet dès que le dossier a des photos.
  { slug: 'bluespace' },
  { slug: 'g-shock' },
  { slug: 'satisfy' },
]

export const realisationsPage = {
  eyebrow: 'Nos réalisations',
  title: 'Nos travaux réalisés',
  intro:
    'Maintenance, propreté et petits travaux : découvrez quelques-unes de nos interventions pour les entreprises et les particuliers, notamment des travaux de maintenance tels que le remplacement d’éclairages, les contrôles annuels obligatoires, la protection incendie…',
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
    slug: 'entretien',
    label: 'Travaux d’entretien',
    tab: 'Entretien',
    category: 'Entretien',
    summary: 'Éclairage et contrôles électriques',
    title: 'Travaux d’entretien',
    text: 'Il s’agit ici de travaux d’entretien en magasin : remplacement des éclairages (rails, projecteurs, spots encastrés) et révision annuelle de l’installation électrique et des issues de secours (tableaux, blocs BAES).',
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
  {
    slug: 'vitrines',
    label: 'Protection de vitrines',
    tab: 'Vitrines',
    category: 'Protection',
    summary: 'Lors des manifestations',
    title: 'Protection de vitrines',
    text: 'Protection de vitrines que nous proposons à nos clients pour les manifestations.',
  },
]

/** Clients + infos de la page, assemblés (logo, nom, secteur…). */
export const clientWorks = clientWorksInfo.flatMap((info) => {
  const client = clients.find((c) => c.slug === info.slug)
  return client ? [{ ...client, ...info }] : []
})
