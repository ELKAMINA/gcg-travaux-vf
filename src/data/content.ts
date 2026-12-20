/**
 * Contenu éditorial du site. Modifier les textes et images ici,
 * sans toucher aux composants.
 */

export const navLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Nos services', href: '/#services' },
  { label: 'Nos travaux', href: '/realisations' },
] as const

export const quoteCta = { label: 'Demander un devis', href: '/contact' }

/**
 * Coordonnées affichées sur la page Contact et dans le pied de page.
 * Les demandes du formulaire sont envoyées à `email` (service FormSubmit, voir src/lib/contact.ts).
 */
export const contact = {
  email: 'gcg.travaux@gmail.com',
  /** Format affiché */
  phone: '06 16 50 36 96',
  phoneHref: 'tel:+33616503696',
  availability: 'Assistance 24/7, 7 jours sur 7',
}

export const hero = {
  /** Slogan du logo, affiché dans l'étiquette au-dessus du titre */
  tagline: 'Maintenance & propreté pour entreprises et bureaux',
  title:
    'Nous assurons la maintenance de vos installations pour qu’elles durent plus longtemps et fonctionnent mieux.',
  /** Partie du titre mise en valeur en vert (doit figurer telle quelle dans `title`) */
  titleHighlight: 'la maintenance de vos installations',
  subtitle: 'Bureaux, commerces et particuliers\u00a0: des professionnels à votre service.',
  /** Points forts affichés sous les boutons */
  highlights: ['Assistance 24/7', 'Intervention rapide', 'Entreprises & particuliers'],
  background: '/hero_services.gif',
} as const

export const servicesIntro = {
  eyebrow: 'Services',
  title: 'Services globaux et solutions sur mesure',
  badge: '24/7 • Assistance',
  text: 'Nous prenons en charge la sécurité incendie, la lutte contre les nuisibles, le maintien de la climatisation, et l’électricité. Notre équipe garantit un environnement sûr et fonctionnel pour vos collaborateurs.',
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
      'Nous proposons des prestations de nettoyage professionnelles, adaptées aux besoins des entreprises.',
    icon: 'cleaning',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=900&auto=format&fit=crop',
  },
  {
    key: 'Rénovations',
    title: 'Rénovations et protections',
    description:
      'Nos techniciens, spécialisés dans les interventions multitechniques (tels que protections des vitrines pendant les manifestions..), vous garantiront une prestation de qualité.',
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

/**
 * Logos du bandeau « Ils nous ont fait confiance ».
 * Pour ajouter un client : déposer son logo détouré (PNG transparent) dans public/clients/
 * et indiquer `ratio` = largeur / hauteur de l'image (sert à égaliser les tailles).
 */
export const clients: { slug: string; name: string; logo?: string; ratio?: number }[] = [
  {
    slug: 'sagarbe',
    name: 'Sagarbe Facility Services',
    logo: '/clients/sagarbe.png',
    ratio: 4.278,
  },
  { slug: 'ugg', name: 'UGG', logo: '/clients/ugg.png', ratio: 2.162 },
  { slug: 'bluespace', name: 'Bluespace', logo: '/clients/bluespace.png', ratio: 4.908 },
  { slug: 'hoka', name: 'HOKA', logo: '/clients/hoka.png', ratio: 3.609 },
  { slug: 'deckers', name: 'Deckers Brands', logo: '/clients/deckers.png', ratio: 3.556 },
  { slug: 'caixabank', name: 'CaixaBank', logo: '/clients/caixabank.png', ratio: 5.042 },
  { slug: 'g-shock', name: 'G-SHOCK', logo: '/clients/g-shock.png', ratio: 5.892 },
  { slug: 'satisfy', name: 'Satisfy', logo: '/clients/satisfy.png', ratio: 5.988 },
  { slug: 'saucony', name: 'Saucony', logo: '/clients/saucony.png', ratio: 4.176 },
]
