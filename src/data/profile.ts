// ============================================================
//  TOUT LE CONTENU DU SITE EST ICI — modifie ce fichier.
//  Pour un projet : mets `link` / `repo` à '' pour masquer le lien.
// ============================================================

export const profile = {
  firstName: 'Trésor',
  lastName: 'Mufalme Shamwami',
  initials: 'TM',
  // Adresse publique du site (domaine Vercel ou nom de domaine perso) — utilisée pour le SEO
  siteUrl: 'https://tresormufalme.vercel.app',
  alternateNames: ['Trésor Mufalme', 'Tresor Mufalme', 'Tresor Mufalme Shamwami', 'King Trésor Mufalme'],
  twitter: '@MufalmeTresor',
  role: 'Ingénieur SI · Full-Stack Java / Spring Boot',
  location: 'Bukavu, RD Congo · Remote',
  timezone: 'Africa/Lubumbashi', // fuseau affiché dans le hero
  timezoneLabel: 'Bukavu',
  email: 'kingtresormufalme@gmail.com',
  links: {
    github: 'https://github.com/Tresormufalme',
    linkedin: 'https://www.linkedin.com/in/tr%C3%A9sor-mufalme-shamwami-015b67324',
    x: 'https://x.com/MufalmeTresor',
    cv: './cv-tresor-mufalme.pdf',
  },
  available: true,
  tagline:
    'Ingénieur en systèmes d’information de gestion. Je conçois des plateformes robustes — du schéma PostgreSQL jusqu’au pixel Angular.',
  about: [
    'Développeur full-stack passionné, je travaille aujourd’hui sur openIFMIS, un système intégré de gestion des finances publiques, avec Spring Boot et PostgreSQL. Comptabilité, budget-programme, plans comptables multidimensionnels : je parle le langage du métier autant que celui du code.',
    'Du temps réel à l’orchestration de microservices avec Docker, j’accompagne les projets de la conception à la production — avec Angular, Next.js, Spring Boot, FastAPI et des agents IA intégrés à mes outils. Ouvert au remote, je cherche des défis techniques au sein d’équipes innovantes.',
  ],
  stats: [
    { value: 7, suffix: '+', label: 'plateformes livrées', decimals: 0 },
    { value: 4, suffix: '', label: 'langues parlées' },
    { value: 1, suffix: ' an', label: 'de data science sur Kaggle' },
  ],
};

export const stack = [
  { group: 'Backend', items: ['Java', 'Spring Boot', 'FastAPI (Python)', 'Node.js', 'PHP', 'C++ / C'] },
  { group: 'Frontend', items: ['Angular', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'UI/UX · Figma'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'Firebase', 'InfluxDB', 'Analyse de données', 'Merise · UML'] },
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

export const projects = [
  {
    id: '01',
    title: 'openIFMIS',
    kind: 'Finances publiques · Rwanda',
    year: '2025 —',
    description:
      'Système intégré de gestion des finances publiques : comptabilité, budget-programme et plan comptable multidimensionnel. Développement backend Spring Boot sur PostgreSQL.',
    tags: ['Spring Boot', 'Java', 'PostgreSQL', 'Finance'],
    hue: 22,
    link: '',
    repo: '',
  },
  {
    id: '02',
    title: 'AGTPC',
    kind: 'Transport public · Sud-Kivu',
    year: '2026 —',
    description:
      'Plateforme de gestion des transports publics : données en temps réel avec Firebase, interface Angular + Tailwind. Digitalisation d’un secteur traditionnel et meilleure traçabilité des opérations.',
    tags: ['Angular', 'Firebase', 'Tailwind', 'Temps réel'],
    hue: 355,
    link: '',
    repo: '',
  },
  {
    id: '03',
    title: 'TrackPro Athletics',
    kind: 'API sport & IA · Quarante Studio',
    year: '2026',
    description:
      'Module API d’une plateforme de suivi sportif combinant capteurs connectés et analyse vidéo par IA : calibration, sessions et ingestion de métriques en temps réel.',
    tags: ['FastAPI', 'InfluxDB', 'PostgreSQL', 'IA'],
    hue: 170,
    link: '',
    repo: '',
  },
  {
    id: '04',
    title: 'DEPARTOUT',
    kind: 'Plateforme de protection de l’enfance',
    year: '2025 — 26',
    description:
      'Base PostgreSQL et contrôle d’accès par rôles (Super Admin, Admins régionaux, Visiteurs), workflow de rapports Brouillon → Soumis → Validé et tableau de bord des indicateurs.',
    tags: ['PostgreSQL', 'RBAC', 'Workflow', 'Dashboard'],
    hue: 210,
    link: '',
    repo: '',
  },
  {
    id: '05',
    title: 'Uraisi',
    kind: 'Blog & partage de contenu',
    year: '2025',
    description:
      'CMS d’articles (édition, catégories, publication), optimisation SEO et design entièrement responsive.',
    tags: ['CMS', 'SEO', 'UI Design', 'Responsive'],
    hue: 280,
    link: '',
    repo: '',
  },
];

export const experience = [
  {
    period: 'Déc. 2025 — Aujourd’hui',
    title: 'Software Engineer',
    company: 'openIFMIS · Rwanda',
    text: 'Développement d’un système intégré de gestion des finances publiques en Spring Boot et PostgreSQL : comptabilité, budget-programme, plan comptable multidimensionnel.',
  },
  {
    period: 'Juin — Août 2026',
    title: 'Backend Developer — Module API',
    company: 'Quarante Studio · TrackPro Athletics (remote)',
    text: 'API FastAPI d’une plateforme de suivi sportif (capteurs + analyse vidéo IA) : endpoints de calibration, gestion des sessions, ingestion temps réel InfluxDB / PostgreSQL, en équipe distribuée.',
  },
  {
    period: 'Janv. 2026 — Aujourd’hui',
    title: 'Full-Stack Developer',
    company: 'AGTPC · Agence de gestion des transports publics',
    text: 'Plateforme web de gestion des transports publics du Sud-Kivu : architecture Angular + Firebase temps réel, interface Tailwind CSS.',
  },
  {
    period: 'Oct. 2025 — Avr. 2026',
    title: 'Full-Stack Developer & Concepteur système',
    company: 'DEPARTOUT',
    text: 'Base de données relationnelle PostgreSQL, RBAC, workflow de validation des rapports et tableau de bord administrateur.',
  },
  {
    period: 'Bukavu',
    title: 'Fondateur & Formateur',
    company: 'TechGenuis',
    text: 'Formation des jeunes au développement web : Angular, Firebase et outils modernes.',
  },
  {
    period: '2023 — 2026',
    title: 'Ingénieur technicien en SI de gestion',
    company: 'Institut Supérieur Pédagogique (ISP-Bukavu)',
    text: 'Conception de systèmes d’information, algorithmique, Java, C++, C, bases de données, Merise / UML, réseaux. Stage IT au bureau des inscriptions (automatisation des tâches administratives).',
  },
];
