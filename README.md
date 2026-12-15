# Portfolio — Développeur Full-Stack Java

Site portfolio en 3D avec motion design : **Three.js** (particules + shaders GLSL), **GSAP** (ScrollTrigger, SplitText), **Lenis** (scroll fluide), **Vite** + **TypeScript**.

## Ce qu'il y a dedans

- **18 000 particules** (shader GLSL maison) qui explosent et **se reconstruisent** en une nouvelle forme à chaque section :
  planète → nœud torique → base de données → grille de microservices → double hélice → galaxie.
  Les couleurs suivent la stack : Java (orange), Spring (vert), PostgreSQL (bleu), Angular (rouge).
- Bloom (post-processing), répulsion des particules à la souris, parallaxe caméra.
- Preloader « boot » avec compteur, ouverture en rideau.
- Titres animés lettre par lettre en 3D, paragraphe révélé mot à mot au scroll.
- Carte de code Java **tapée en direct** avec coloration syntaxique et tilt 3D.
- **Sphère 3D de technologies** qui tourne (pilotée par la souris).
- Schéma d'architecture animé Angular → Spring Boot → PostgreSQL (paquets qui circulent).
- Galerie de projets **horizontale épinglée** avec cartes en perspective, reflet et tilt.
- Timeline qui se dessine au scroll, marquee qui accélère avec la vitesse de scroll.
- Curseur personnalisé, boutons magnétiques, grain, barre de progression.
- Responsive (mobile allégé) et `prefers-reduced-motion` respecté.

## Personnaliser

Tout le contenu est dans **`src/data/profile.ts`** : nom, rôle, e-mail, liens, textes, stack, projets, parcours.

## Langues (français / anglais)

- Le site existe en **français sur `/`** et en **anglais sur `/en/`**, les deux pré-rendus au build.
- Les textes traduits s'écrivent `{ fr: '…', en: '…' }` dans `src/data/profile.ts` ; les textes de l'interface sont dans **`src/i18n.ts`** (`index.html` est un gabarit avec des `{{t:clé}}`).
- Choix de la langue : le bouton **FR / EN** est mémorisé ; sinon, sur `/`, la langue préférée du navigateur (français ou anglais), puis la région (fuseau horaire d'un pays francophone → français), sinon anglais. Les robots des moteurs de recherche ne sont pas redirigés.
- Pour une image de partage en anglais, ajouter `public/og-image-en.png` (1200 × 630) : elle est utilisée automatiquement.
Les projets et expériences fournis sont des **exemples à remplacer**.

## Lancer en local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # sortie dans dist/
```

## Déployer sur Vercel

1. Pousser ce dépôt sur GitHub.
2. Sur vercel.com → **Add New… → Project** → importer le dépôt.
3. Vercel détecte Vite automatiquement (`vercel.json` est fourni) → **Deploy**.

Chaque `git push` sur `main` redéploie le site automatiquement.

## Référencement (Google & IA)

Généré automatiquement au build par le plugin `portfolio-seo` (`vite.config.ts`) :

- **Contenu pré-rendu** dans le HTML (lisible sans JavaScript par Google, Bing et les robots des IA).
- **Données structurées JSON-LD** `Person` + `ProfilePage` + `WebSite` (nom, variantes du nom, métier, compétences, liens GitHub / LinkedIn / X).
- Balises `title`, `description`, `canonical`, Open Graph et Twitter Card avec l'image `public/og-image.png`.
- `robots.txt` (robots des moteurs et des IA autorisés), `sitemap.xml` (avec les versions fr / en) et **`llms.txt`** (résumé pour les IA, aussi en anglais dans `/en/llms.txt`).
- Liens `hreflang` fr / en / x-default, `canonical` et `og:locale` propres à chaque langue.

L'URL du site se règle dans `src/data/profile.ts` → `siteUrl`.
Pour vérifier le site dans Google Search Console / Bing Webmaster Tools, ajouter sur Vercel les variables
d'environnement `GOOGLE_SITE_VERIFICATION` et/ou `BING_SITE_VERIFICATION` (le code fourni par l'outil), puis redéployer.
