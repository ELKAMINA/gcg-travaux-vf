/**
 * Contenu éditorial du site. Modifier les textes et images ici,
 * sans toucher aux composants.
 */

export const navLinks = [
  { label: 'Accueil', href: '#home' },
  { label: 'Nos services', href: '#services' },
  { label: 'Nos travaux', href: '#projects' },
] as const

export const quoteCta = { label: 'Demander un devis', href: '#contact' }

export const hero = {
  /** Slogan du logo, affiché dans l'étiquette au-dessus du titre */
  tagline: 'Maintenance & propreté pour entreprises et bureaux',
  title:
    'Notre entreprise est dédiée à la maintenance de vos installations, visant à assurer leurs pérennités et leurs durabilités, tout en améliorant leurs performances et leurs conservations.',
  /** Partie du titre mise en valeur en vert (doit figurer telle quelle dans `title`) */
  titleHighlight: 'la maintenance de vos installations',
  subtitle: 'Bureaux, commerces et particuliers\u00a0: des professionnels à votre service.',
  /** Points forts affichés sous les boutons */
  highlights: ['Assistance 24/7', 'Intervention rapide', 'Entreprises & particuliers'],
  /** Métiers de la carte de marque (à droite, sur ordinateur) */
  trades: [
    { icon: 'wrench', label: 'Maintenance' },
    { icon: 'building', label: 'Bureaux' },
    { icon: 'cleaning', label: 'Propreté' },
  ],
  background: '/hero_services.gif',
} as const

export const servicesIntro = {
  eyebrow: 'Services',
  title: 'Services globaux et solutions sur mesure',
  badge: '24/7 • Assistance',
  text: 'Nous prenons en charge la sécurité incendie, la lutte contre les nuisibles, le maintien de la climatisation, la plomberie et l’électricité. Notre équipe garantit un environnement sûr et fonctionnel pour vos collaborateurs.',
}

export type ServiceIcon = 'wrench' | 'cleaning' | 'plumbing' | 'phone'

export type Service = {
  key: string
  title: string
  description: string
  icon: ServiceIcon
  image: string
}

export const services: Service[] = [
  {
    key: 'maintenance',
    title: 'Maintenance',
    description:
      'Notre équipe assure la maintenance complète de vos locaux, qu’il s’agisse de bureaux, commerces ou espaces collectifs.',
    icon: 'wrench',
    image: '/maintenance.webp',
  },
  {
    key: 'menage',
    title: 'Ménage et maintien des espaces',
    description:
      'Nous proposons des prestations de nettoyage professionnelles, adaptées aux besoins des entreprises comme des particuliers.',
    icon: 'cleaning',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=900&auto=format&fit=crop',
  },
  {
    key: 'plomberie',
    title: 'Plomberie',
    description:
      'Nos spécialistes en plomberie interviennent rapidement pour l’installation, la réparation et l’entretien de vos réseaux sanitaires.',
    icon: 'plumbing',
    image: '/plomberie.webp',
  },
  {
    key: 'application',
    title: 'Application & Assistance 24/7',
    description:
      'Nous mettons à votre disposition une application intuitive permettant de déclarer instantanément tout incident (panne électrique, fuite d’eau, problème technique, besoin de nettoyage urgent, etc.).',
    icon: 'phone',
    image: '/assistance.webp',
  },
]

export type Project = {
  title: string
  description: string
  image: string
  category?: string
}

// TODO : remplacer les photos d'exemple (picsum.photos) et les descriptions par les vrais chantiers.
export const projects: Project[] = ['Sagarbe', 'Hoka', 'UGG', 'Deckers', 'UGG', 'Bluespace'].map(
  (title, i) => ({
    title,
    description: 'Description du projet',
    image: `https://picsum.photos/seed/pg-${i}/600/450`,
  }),
)

export const clients = ['Sagarbe', 'UGG', 'Bluespace', 'Hoka', 'Deckers']
