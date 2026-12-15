// ============================================================
//  TOUT LE CONTENU DU SITE EST ICI — modifie ce fichier.
//  Les textes traduits s'écrivent { fr: '…', en: '…' } (français sur /, anglais sur /en/).
//  Pour un projet : mets `link` / `repo` à '' pour masquer le lien.
// ============================================================

import type { L } from '../i18n';

export const profile = {
  firstName: 'Trésor',
  lastName: 'Mufalme Shamwami',
  initials: 'TM',
  // Adresse publique du site (domaine Vercel ou nom de domaine perso) — utilisée pour le SEO
  siteUrl: 'https://tresormufalme.vercel.app',
  alternateNames: ['Trésor Mufalme', 'Tresor Mufalme', 'Tresor Mufalme Shamwami', 'King Trésor Mufalme'],
  twitter: '@MufalmeTresor',
  role: { fr: 'Ingénieur SI · Full-Stack Java / Spring Boot', en: 'IS Engineer · Full-Stack Java / Spring Boot' } as L,
  location: { fr: 'Bukavu, RD Congo · Remote', en: 'Bukavu, DR Congo · Remote' } as L,
  timezone: 'Africa/Lubumbashi', // fuseau affiché dans le hero
  timezoneLabel: 'Bukavu',
  email: 'kingtresormufalme@gmail.com',
  links: {
    github: 'https://github.com/Tresormufalme',
    linkedin: 'https://www.linkedin.com/in/tr%C3%A9sor-mufalme-shamwami-015b67324',
    x: 'https://x.com/MufalmeTresor',
    cv: '/cv-tresor-mufalme.pdf',
  },
  available: true,
  tagline: {
    fr: 'Ingénieur en systèmes d’information de gestion. Je conçois des plateformes robustes — du schéma PostgreSQL jusqu’au pixel Angular.',
    en: 'Management information systems engineer. I design robust platforms — from the PostgreSQL schema all the way to the Angular pixel.',
  } as L,
  about: [
    {
      fr: 'Développeur full-stack passionné, je travaille aujourd’hui sur openIFMIS, un système intégré de gestion des finances publiques, avec Spring Boot et PostgreSQL. Comptabilité, budget-programme, plans comptables multidimensionnels : je parle le langage du métier autant que celui du code.',
      en: 'A passionate full-stack developer, I currently work on openIFMIS, an integrated public financial management system, with Spring Boot and PostgreSQL. Accounting, program-based budgeting, multidimensional charts of accounts: I speak the language of the business as well as the language of code.',
    },
    {
      fr: 'Du temps réel à l’orchestration de microservices avec Docker, j’accompagne les projets de la conception à la production — avec Angular, Next.js, Spring Boot, FastAPI et des agents IA intégrés à mes outils. Ouvert au remote, je cherche des défis techniques au sein d’équipes innovantes.',
      en: 'From real-time data to microservice orchestration with Docker, I support projects from design to production — with Angular, Next.js, Spring Boot, FastAPI and AI agents built into my tools. Open to remote work, I am looking for technical challenges within innovative teams.',
    },
  ] as L[],
  stats: [
    { value: 7, suffix: '+', label: { fr: 'plateformes livrées', en: 'platforms delivered' } as L, decimals: 0 },
    { value: 4, suffix: '', label: { fr: 'langues parlées', en: 'languages spoken' } as L },
    { value: 1, suffix: { fr: ' an', en: ' year' } as L | string, label: { fr: 'de data science sur Kaggle', en: 'of data science on Kaggle' } as L },
  ] as { value: number; suffix: L | string; label: L; decimals?: number }[],
};

export const stack: { group: string; items: (L | string)[] }[] = [
  { group: 'Backend', items: ['Java', 'Spring Boot', 'FastAPI (Python)', 'Node.js', 'PHP', 'C++ / C'] },
  { group: 'Frontend', items: ['Angular', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'UI/UX · Figma'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'Firebase', 'InfluxDB', { fr: 'Analyse de données', en: 'Data analysis' }, 'Merise · UML'] },
  { group: 'Archi & DevOps', items: ['Docker · Compose', 'Git · GitHub', 'Vercel', 'RBAC · SSO', 'CQRS · Audit trail', 'Optimistic locking'] },
];

export const orbit = [
  { name: 'Java', color: '#f89820' },
  { name: 'Spring Boot', color: '#6db33f' },
  { name: 'Angular', color: '#dd0031' },
  { name: 'PostgreSQL', color: '#4f8ad1' },
  { name: 'Docker', color: '#2496ed' },
  { name: 'Next.js', color: '#d9d9d9' },
  { name: 'FastAPI', color: '#05998b' },
  { name: 'Firebase', color: '#ffca28' },
  { name: 'Tailwind', color: '#38bdf8' },
  { name: 'InfluxDB', color: '#9b5cf6' },
  { name: 'React', color: '#61dafb' },
  { name: 'Git', color: '#f05033' },
];

export type Project = {
  id: string;
  title: string;
  kind: L;
  year: string;
  description: L;
  tags: (L | string)[];
  hue: number;
  link: string;
  repo: string;
};

export const projects: Project[] = [
  {
    id: '01',
    title: 'openIFMIS',
    kind: { fr: 'Finances publiques · Rwanda', en: 'Public finance · Rwanda' },
    year: '2025 —',
    description: {
      fr: 'Système intégré de gestion des finances publiques : comptabilité, budget-programme et plan comptable multidimensionnel. Développement backend Spring Boot sur PostgreSQL.',
      en: 'Integrated public financial management system: accounting, program-based budgeting and a multidimensional chart of accounts. Spring Boot backend development on PostgreSQL.',
    },
    tags: ['Spring Boot', 'Java', 'PostgreSQL', 'Finance'],
    hue: 22,
    link: '',
    repo: '',
  },
  {
    id: '02',
    title: 'AGTPC',
    kind: { fr: 'Transport public · Sud-Kivu', en: 'Public transport · South Kivu' },
    year: '2026 —',
    description: {
      fr: 'Plateforme de gestion des transports publics : données en temps réel avec Firebase, interface Angular + Tailwind. Digitalisation d’un secteur traditionnel et meilleure traçabilité des opérations.',
      en: 'Public transport management platform: real-time data with Firebase, Angular + Tailwind interface. Digitalization of a traditional sector and better traceability of operations.',
    },
    tags: ['Angular', 'Firebase', 'Tailwind', { fr: 'Temps réel', en: 'Real-time' }],
    hue: 355,
    link: '',
    repo: '',
  },
  {
    id: '03',
    title: 'TrackPro Athletics',
    kind: { fr: 'API sport & IA · Quarante Studio', en: 'Sports & AI API · Quarante Studio' },
    year: '2026',
    description: {
      fr: 'Module API d’une plateforme de suivi sportif combinant capteurs connectés et analyse vidéo par IA : calibration, sessions et ingestion de métriques en temps réel.',
      en: 'API module of a sports tracking platform combining wearable sensors and AI-powered video analysis: calibration, sessions and real-time metrics ingestion.',
    },
    tags: ['FastAPI', 'InfluxDB', 'PostgreSQL', { fr: 'IA', en: 'AI' }],
    hue: 170,
    link: '',
    repo: '',
  },
  {
    id: '04',
    title: 'DEPARTOUT',
    kind: { fr: 'Plateforme de protection de l’enfance', en: 'Child protection platform' },
    year: '2025 — 26',
    description: {
      fr: 'Base PostgreSQL et contrôle d’accès par rôles (Super Admin, Admins régionaux, Visiteurs), workflow de rapports Brouillon → Soumis → Validé et tableau de bord des indicateurs.',
      en: 'PostgreSQL database and role-based access control (Super Admin, Regional Admins, Visitors), a Draft → Submitted → Validated report workflow and a dashboard of key indicators.',
    },
    tags: ['PostgreSQL', 'RBAC', 'Workflow', 'Dashboard'],
    hue: 210,
    link: '',
    repo: '',
  },
  {
    id: '05',
    title: 'Uraisi',
    kind: { fr: 'Blog & partage de contenu', en: 'Blogging & content sharing' },
    year: '2025',
    description: {
      fr: 'CMS d’articles (édition, catégories, publication), optimisation SEO et design entièrement responsive.',
      en: 'Article CMS (editing, categories, publishing), SEO optimization and fully responsive design.',
    },
    tags: ['CMS', 'SEO', 'UI Design', 'Responsive'],
    hue: 280,
    link: '',
    repo: '',
  },
];

export const experience: { period: L | string; title: L | string; company: L | string; text: L }[] = [
  {
    period: { fr: 'Déc. 2025 — Aujourd’hui', en: 'Dec 2025 — Present' },
    title: 'Software Engineer',
    company: 'openIFMIS · Rwanda',
    text: {
      fr: 'Développement d’un système intégré de gestion des finances publiques en Spring Boot et PostgreSQL : comptabilité, budget-programme, plan comptable multidimensionnel.',
      en: 'Development of an integrated public financial management system with Spring Boot and PostgreSQL: accounting, program-based budgeting, multidimensional chart of accounts.',
    },
  },
  {
    period: { fr: 'Juin — Août 2026', en: 'Jun — Aug 2026' },
    title: { fr: 'Backend Developer — Module API', en: 'Backend Developer — API Module' },
    company: 'Quarante Studio · TrackPro Athletics (remote)',
    text: {
      fr: 'API FastAPI d’une plateforme de suivi sportif (capteurs + analyse vidéo IA) : endpoints de calibration, gestion des sessions, ingestion temps réel InfluxDB / PostgreSQL, en équipe distribuée.',
      en: 'FastAPI API for a sports tracking platform (sensors + AI video analysis): calibration endpoints, session management, real-time InfluxDB / PostgreSQL ingestion, within a distributed team.',
    },
  },
  {
    period: { fr: 'Janv. 2026 — Aujourd’hui', en: 'Jan 2026 — Present' },
    title: 'Full-Stack Developer',
    company: { fr: 'AGTPC · Agence de gestion des transports publics', en: 'AGTPC · Public Transport Management Agency' },
    text: {
      fr: 'Plateforme web de gestion des transports publics du Sud-Kivu : architecture Angular + Firebase temps réel, interface Tailwind CSS.',
      en: 'Web platform for managing public transport in South Kivu: real-time Angular + Firebase architecture, Tailwind CSS interface.',
    },
  },
  {
    period: { fr: 'Oct. 2025 — Avr. 2026', en: 'Oct 2025 — Apr 2026' },
    title: { fr: 'Full-Stack Developer & Concepteur système', en: 'Full-Stack Developer & Systems Designer' },
    company: 'DEPARTOUT',
    text: {
      fr: 'Base de données relationnelle PostgreSQL, RBAC, workflow de validation des rapports et tableau de bord administrateur.',
      en: 'Relational PostgreSQL database, RBAC, report approval workflow and admin dashboard.',
    },
  },
  {
    period: 'Bukavu',
    title: { fr: 'Fondateur & Formateur', en: 'Founder & Trainer' },
    company: 'TechGenuis',
    text: {
      fr: 'Formation des jeunes au développement web : Angular, Firebase et outils modernes.',
      en: 'Training young people in web development: Angular, Firebase and modern tools.',
    },
  },
  {
    period: '2023 — 2026',
    title: { fr: 'Ingénieur technicien en SI de gestion', en: 'Engineering Technician in Management Information Systems' },
    company: { fr: 'Institut Supérieur Pédagogique (ISP-Bukavu)', en: 'Higher Pedagogical Institute (ISP-Bukavu)' },
    text: {
      fr: 'Conception de systèmes d’information, algorithmique, Java, C++, C, bases de données, Merise / UML, réseaux. Stage IT au bureau des inscriptions (automatisation des tâches administratives).',
      en: 'Information systems design, algorithms, Java, C++, C, databases, Merise / UML, networks. IT internship at the enrollment office (automation of administrative tasks).',
    },
  },
];
