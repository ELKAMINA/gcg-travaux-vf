# GCG Global Services — site vitrine

React 19 · TypeScript · Vite · **Tailwind CSS v4** · **Storybook** (design system)

## Démarrer

```bash
npm install
npm run dev              # site sur http://localhost:5173
npm run storybook        # design system sur http://localhost:6006
```

| Script                               | Rôle                                                  |
| ------------------------------------ | ----------------------------------------------------- |
| `npm run build`                      | Vérifie les types puis construit le site dans `dist/` |
| `npm run preview`                    | Sert la version construite                            |
| `npm run build-storybook`            | Construit le Storybook statique (`storybook-static/`) |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript                                   |
| `npm run format`                     | Prettier (trie aussi les classes Tailwind)            |

Déploiement Netlify : `netlify.toml` est fourni (commande `npm run build`, dossier `dist`).

## Architecture

```
src/
  styles/index.css        Design tokens (@theme) : couleurs, ombres, rayons, animations
  lib/cn.ts               Fusion de classes Tailwind (clsx + tailwind-merge)
  data/content.ts         TOUS les textes, images, liens → à modifier ici
  components/
    ui/                   Atomes : Button, Badge, Eyebrow, IconBadge, SectionHeader, Container, Logo, Marquee
    cards/                ServiceCard, ProjectCard (variantes overlay / classic)
    layout/               Navbar (menu mobile), Footer
  sections/               Hero, Services, Projects
  stories/                Documentation Storybook : introduction, couleurs, typographie, effets
public/                   Images (WebP optimisées), logo, GIF du hero
```

Chaque composant a son fichier `*.stories.tsx` à côté de lui.

## Maintenir le design system

- **Changer une couleur** : modifier la variable dans `src/styles/index.css`. Toutes les classes (`bg-brand-500`…) suivent.
- **Ajouter une variante** de bouton/badge : l'ajouter dans le `cva(...)` du composant, puis une story.
- **Nouveau composant** : le créer dans le bon dossier, l'exporter dans `index.ts`, écrire sa story.
- **Pas de couleurs en dur** ni de classes Tailwind par défaut (`green-500`) : utiliser les tokens.
- Vérifier l'onglet **Accessibility** de Storybook (addon a11y) avant de valider.

## Page « Nos réalisations » (/realisations)

**Ajouter des photos** : déposez-les dans `src/assets/realisations/<dossier>/`, puis lancez :

```bash
npm run photos
```

| Dossier                               | Contenu                                        |
| ------------------------------------- | ---------------------------------------------- |
| `sagarbe`, `ugg`, `hoka`, `caixabank` | Photos de chaque client entreprise             |
| `particuliers`                        | Photos des travaux chez les particuliers       |
| `renovation`                          | Autres travaux (maçonnerie, réseaux, cloisons) |

- Les photos sont détectées automatiquement et triées par nom de fichier (`01.jpg`, `02.jpg`…). La première sert de couverture.
- `npm run photos` redimensionne (1600 px max) et convertit en WebP : une photo de téléphone de 4 Mo passe à ~200 Ko.
- Un client sans photo n'apparaît pas sur la page (sur l'accueil, son logo remplace la photo).
- Pendant `npm run dev` et dans Storybook, des **photos d'exemple** remplissent les dossiers vides. Jamais sur le site en ligne.

**Ajouter un client** : logo détouré dans `public/clients/`, une ligne dans `clients` (`src/data/content.ts`),
un dossier de photos, une ligne dans `clientWorksInfo` (`src/data/realisations.ts`). Secteur et description sont facultatifs.

**Composants** : `ClientCase` (bloc client), `BentoGallery` (mosaïque 1 à 5 vignettes, « +N »),
`MasonryGallery` (colonnes, particuliers et rénovation générale ; groupes définis dans `photoGroups`), `Lightbox` (plein écran : flèches, Échap, balayage, miniatures),
`ClientLogo` (logo monochrome à taille harmonisée), `SmartLink` (liens internes sans rechargement).

Netlify : `public/_redirects` renvoie toutes les URL vers l'application (sinon `/realisations` donnerait une erreur 404).

## Responsive

Points de rupture Tailwind (approche _mobile first_ : la classe sans préfixe vaut pour le mobile) :

| Préfixe   | Largeur   | Ce qui change                                                                                                                 |
| --------- | --------- | ----------------------------------------------------------------------------------------------------------------------------- |
| _(aucun)_ | < 640 px  | Menu burger, boutons du hero pleine largeur, cartes de service empilées (photo en haut), projets en carrousel à faire glisser |
| `sm:`     | ≥ 640 px  | Cartes de service horizontales (photo à gauche), projets en grille de 2                                                       |
| `md:`     | ≥ 768 px  | Menu complet, tailles de titres intermédiaires                                                                                |
| `lg:`     | ≥ 1024 px | Services sur 2 colonnes, projets sur 3, badge 24/7 à côté du titre, tailles d'origine                                         |

Dans Storybook, les stories « Page complète — mobile / tablette » et le sélecteur de taille d'écran
(barre d'outils) permettent de vérifier chaque composant. Tester au minimum à 360, 390, 768 et 1280 px.

## Différences avec la version d'origine (MUI)

- MUI remplacé par Tailwind ; icônes `lucide-react` ; animation du hero en CSS (plus de framer-motion).
- Corrections : « Assistance » (typo), « Demander un devis », balise viewport, type du favicon,
  identifiants de section uniques (`#home`, `#services`, `#projects`, `#contact`), menu mobile fonctionnel,
  texte des cartes de service plus tronqué.
- Boutons : flèche animée, élévation au survol, variante « light » vitrée, focus clavier visible.
- Cartes : zoom photo, élévation, barre verte (services) ; cartes projet style portfolio avec étiquette
  de catégorie et flèche (variante `classic` disponible pour retrouver l'ancien rendu).
- Images converties en WebP (≈ 6 Mo → 150 Ko). Respect de « réduire les animations ».

## À faire

- Remplacer les photos d'exemple des projets (`picsum.photos`) et les « Description du projet » dans `src/data/content.ts`.
- Le bouton « Demander un devis » pointe vers `#contact` (pied de page) : brancher un formulaire ou un lien `mailto:`.
- `hero_services.gif` pèse 1 Mo : une vidéo MP4/WebM en boucle serait plus légère.

## Page « Demander un devis » (`/contact`)

- Coordonnées (téléphone, e-mail, disponibilité) : objet `contact` dans `src/data/content.ts`.
- Les demandes sont envoyées par e-mail via [FormSubmit](https://formsubmit.co), sans serveur (`src/lib/contact.ts`).
  À la première demande, FormSubmit envoie un e-mail « Activate Form » à l'adresse `contact.email` : cliquer une fois sur le lien suffit.
- Composants : `ContactForm`, `Field`, `Input`, `Select`, `Textarea` (`src/components/forms/`), visibles dans Storybook (envoi simulé).
