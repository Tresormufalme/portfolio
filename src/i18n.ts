// ============================================================
//  Langues du site : français (/) et anglais (/en/).
//  Les textes de l'interface sont ici ; le contenu (profil, projets,
//  parcours) est dans src/data/profile.ts, au format { fr, en }.
// ============================================================

export type Lang = 'fr' | 'en';
export const LANGS: Lang[] = ['fr', 'en'];
export const DEFAULT_LANG: Lang = 'fr';

/** Texte traduit. */
export type L = { fr: string; en: string };

/** Valeur dans la langue demandée (une chaîne simple est la même dans toutes les langues). */
export const tr = (v: L | string, lang: Lang): string => (typeof v === 'string' ? v : v[lang]);

/** Chemin de la page de chaque langue. */
export const pagePath = (lang: Lang) => (lang === 'fr' ? '/' : `/${lang}/`);

/** Langue de la page en cours (lue sur <html lang>). */
export const currentLang = (): Lang => (document.documentElement.lang.startsWith('en') ? 'en' : 'fr');

export const locale: Record<Lang, { og: string; intl: string }> = {
  fr: { og: 'fr_FR', intl: 'fr-FR' },
  en: { og: 'en_US', intl: 'en-GB' },
};

/** Textes de l'interface, insérés au build à la place des {{t:clé}} de index.html. */
export const ui = {
  'meta.search': {
    fr: 'Portfolio de développeur full-stack Java, Spring Boot, PostgreSQL et Angular, sur fond sombre avec des particules 3D lumineuses qui se reconstruisent en planète, nœud, base de données, hélice et galaxie au fil du scroll. On y fait défiler une présentation, une stack technique en sphère 3D, une galerie de projets horizontale, un parcours et un contact. Site vitrine animé façon studio de motion design.',
    en: 'Portfolio of a full-stack Java, Spring Boot, PostgreSQL and Angular developer, on a dark background with glowing 3D particles that rebuild themselves into a planet, a knot, a database, a helix and a galaxy as you scroll. You scroll through an introduction, a tech stack shown as a 3D sphere, a horizontal project gallery, a career timeline and a contact section. An animated showcase site in the style of a motion design studio.',
  },
  'loader.init': { fr: 'Initialisation du système', en: 'Initializing system' },
  'cursor.home': { fr: 'Accueil', en: 'Home' },
  'cursor.write': { fr: 'Écrire', en: 'Write' },
  'cursor.view': { fr: 'Voir', en: 'View' },
  'nav.about': { fr: 'À propos', en: 'About' },
  'nav.stack': { fr: 'Stack', en: 'Stack' },
  'nav.projects': { fr: 'Projets', en: 'Projects' },
  'nav.experience': { fr: 'Parcours', en: 'Experience' },
  'nav.contact': { fr: 'Contact', en: 'Contact' },
  'nav.menu': { fr: 'Menu', en: 'Menu' },
  'lang.label': { fr: 'Langue', en: 'Language' },
  available: { fr: 'Disponible', en: 'Available' },
  employed: { fr: 'En poste', en: 'Currently employed' },
  'hud.hero': { fr: 'Système', en: 'System' },
  'hud.about': { fr: 'Architecture', en: 'Architecture' },
  'hud.stack': { fr: 'Base de données', en: 'Database' },
  'hud.projects': { fr: 'Microservices', en: 'Microservices' },
  'hud.experience': { fr: 'Évolution', en: 'Evolution' },
  'hud.contact': { fr: 'Univers', en: 'Universe' },
  'hero.sr': { fr: 'Trésor Mufalme Shamwami, développeur Full-Stack Java — ', en: 'Trésor Mufalme Shamwami, Full-Stack Java developer — ' },
  'hero.line1': { fr: 'Je construis', en: 'I build' },
  'hero.line2': { fr: 'des systèmes', en: 'systems' },
  'hero.line3': { fr: 'qui <em>tiennent.</em>', en: 'that <em>hold up.</em>' },
  'hero.projects': { fr: 'Voir mes projets', en: 'See my projects' },
  'hero.contact': { fr: 'Me contacter', en: 'Contact me' },
  'hero.location': { fr: 'Localisation', en: 'Location' },
  clock: { fr: 'Heure', en: 'Time' },
  'about.title': { fr: 'À propos', en: 'About' },
  'about.photoBack': {
    fr: 'Trésor Mufalme Shamwami en costume lors d’une présentation tech',
    en: 'Trésor Mufalme Shamwami in a suit during a tech presentation',
  },
  'about.photoFront': {
    fr: 'Portrait de Trésor Mufalme Shamwami, développeur Full-Stack Java / Spring Boot',
    en: 'Portrait of Trésor Mufalme Shamwami, Full-Stack Java / Spring Boot developer',
  },
  'about.caption': { fr: 'Trésor Mufalme Shamwami — Bukavu, RD Congo', en: 'Trésor Mufalme Shamwami — Bukavu, DR Congo' },
  'stack.title': { fr: 'Stack technique', en: 'Tech stack' },
  'stack.arch': { fr: 'Architecture type — requête de bout en bout', en: 'Typical architecture — one request, end to end' },
  'projects.title': { fr: 'Projets sélectionnés', en: 'Selected projects' },
  'projects.demo': { fr: 'Démo ↗', en: 'Demo ↗' },
  'projects.code': { fr: 'Code source ↗', en: 'Source code ↗' },
  'experience.title': { fr: 'Parcours', en: 'Experience' },
  'contact.line1': { fr: 'Un projet ?', en: 'Got a project?' },
  'contact.line2': { fr: 'Construisons‑le.', en: 'Let’s build it.' },
  'footer.made': { fr: 'Conçu &amp; développé avec Three.js + GSAP', en: 'Designed &amp; built with Three.js + GSAP' },
  'footer.top': { fr: 'Retour en haut ↑', en: 'Back to top ↑' },
} satisfies Record<string, L>;

export type UiKey = keyof typeof ui;
export const t = (key: UiKey, lang: Lang) => ui[key][lang];

/** Remplace les {{t:clé}} d'un gabarit HTML par les textes de la langue. */
export function translateTemplate(html: string, lang: Lang): string {
  return html.replace(/\{\{t:([\w.]+)\}\}/g, (m, key: string) => (key in ui ? ui[key as UiKey][lang] : m));
}

/**
 * Script en ligne placé dans <head> : choisit la langue avant l'affichage.
 * 1. Le choix fait avec le bouton FR / EN (mémorisé) est toujours respecté.
 * 2. Sinon, sur la page d'accueil (/) : langue préférée du navigateur
 *    (première langue fr ou en de navigator.languages) ;
 *    à défaut, la région (fuseau horaire d'un pays francophone → français) ; sinon anglais.
 * Les robots des moteurs de recherche ne sont jamais redirigés.
 */
export function langScript(lang: Lang): string {
  const fn = (page: string) => {
    try {
      if (/bot|crawl|spider|slurp|lighthouse|preview|facebookexternalhit|embedly|whatsapp|telegram/i.test(navigator.userAgent)) return;
      const saved = localStorage.getItem('lang');
      let want = saved === 'fr' || saved === 'en' ? saved : '';
      if (!want) {
        if (page !== 'fr') return; // une page /en/ ouverte directement reste en anglais
        for (const l of navigator.languages || [navigator.language]) {
          const p = (l || '').slice(0, 2).toLowerCase();
          if (p === 'fr' || p === 'en') { want = p; break; }
        }
        if (!want) {
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
          want = /^(Europe\/(Paris|Brussels|Luxembourg|Monaco)|Africa\/(Kinshasa|Lubumbashi|Brazzaville|Bujumbura|Libreville|Douala|Bangui|Ndjamena|Niamey|Bamako|Dakar|Abidjan|Ouagadougou|Lome|Porto-Novo|Conakry|Nouakchott|Djibouti|Malabo|Tunis|Algiers|Casablanca)|Indian\/(Antananarivo|Comoro|Mayotte|Reunion|Mauritius)|America\/(Montreal|Martinique|Guadeloupe|Cayenne|Port-au-Prince)|Pacific\/(Noumea|Tahiti))$/.test(tz)
            ? 'fr'
            : 'en';
        }
      }
      if (want !== page) location.replace((want === 'fr' ? '/' : '/' + want + '/') + location.search + location.hash);
    } catch (e) {
      /* stockage ou API indisponible : on reste sur la page */
    }
  };
  return `<script>(${fn.toString()})(${JSON.stringify(lang)})</script>`;
}
