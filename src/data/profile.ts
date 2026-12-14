// ============================================================
//  TOUT LE CONTENU DU SITE EST ICI — modifie ce fichier.
//  (Les projets / expériences ci-dessous sont des exemples
//   à remplacer par tes vrais projets.)
// ============================================================

export const profile = {
  firstName: 'Prénom',
  lastName: 'Nom',
  initials: 'PN',
  role: 'Développeur Full-Stack Java',
  location: 'Remote · France / International',
  timezone: 'Europe/Paris', // fuseau affiché dans le hero
  timezoneLabel: 'Paris',
  email: 'contact@exemple.com',
  links: {
    github: 'https://github.com/',
    linkedin: 'https://www.linkedin.com/',
    cv: '#',
  },
  available: true,
  tagline: 'Je conçois des applications robustes — du schéma PostgreSQL jusqu’au pixel Angular.',
  about: [
    'Développeur full-stack spécialisé dans l’écosystème Java. Je construis des API Spring Boot propres, sécurisées et testées, adossées à PostgreSQL, et des interfaces Angular rapides et maintenables.',
    'J’aime les architectures lisibles, le code qui se teste, et les produits qui tiennent la charge en production.',
  ],
  stats: [
    { value: 5, suffix: '+', label: 'années de code' },
    { value: 30, suffix: '+', label: 'API REST livrées' },
    { value: 99.9, suffix: '%', label: 'uptime visé', decimals: 1 },
  ],
};

export const stack = [
  { group: 'Backend', items: ['Java 21', 'Spring Boot 3', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'JUnit 5', 'Maven / Gradle'] },
  { group: 'Frontend', items: ['Angular 19', 'TypeScript', 'RxJS', 'Signals', 'NgRx', 'SCSS', 'Angular Material'] },
  { group: 'Data', items: ['PostgreSQL', 'Flyway', 'Liquibase', 'Redis', 'SQL tuning', 'Indexation'] },
  { group: 'DevOps', items: ['Docker', 'GitHub Actions', 'Linux', 'Nginx', 'JWT / OAuth2', 'OpenAPI'] },
];

export const orbit = [
  { name: 'Java', color: '#f89820' },
  { name: 'Spring', color: '#6db33f' },
  { name: 'Angular', color: '#dd0031' },
  { name: 'PostgreSQL', color: '#4f8ad1' },
  { name: 'Docker', color: '#2496ed' },
  { name: 'TypeScript', color: '#3178c6' },
  { name: 'RxJS', color: '#d6249f' },
  { name: 'JPA', color: '#b8b8b8' },
  { name: 'Redis', color: '#dc382d' },
  { name: 'Git', color: '#f05033' },
  { name: 'JUnit', color: '#25a162' },
  { name: 'Linux', color: '#fcc624' },
];

export const projects = [
  {
    id: '01',
    title: 'ShopFlow',
    kind: 'Plateforme e-commerce',
    year: '2025',
    description:
      'Back-office et boutique : catalogue, panier, paiement, gestion des stocks en temps réel. API Spring Boot sécurisée par JWT, front Angular avec Signals.',
    tags: ['Spring Boot', 'Angular', 'PostgreSQL', 'Stripe'],
    hue: 22,
    link: '#',
    repo: '#',
  },
  {
    id: '02',
    title: 'MediBook',
    kind: 'Prise de rendez-vous médicaux',
    year: '2024',
    description:
      'Agenda multi-praticiens, notifications e-mail, gestion des créneaux avec contraintes métiers. Requêtes PostgreSQL optimisées et migrations Flyway.',
    tags: ['Java 21', 'Spring Security', 'Flyway', 'RxJS'],
    hue: 150,
    link: '#',
    repo: '#',
  },
  {
    id: '03',
    title: 'FleetOps',
    kind: 'Dashboard logistique',
    year: '2024',
    description:
      'Suivi de flotte, tableaux de bord et exports. WebSocket pour le temps réel, cache Redis et pipeline CI/CD Docker + GitHub Actions.',
    tags: ['WebSocket', 'Redis', 'Docker', 'Angular'],
    hue: 210,
    link: '#',
    repo: '#',
  },
  {
    id: '04',
    title: 'TaskForge',
    kind: 'SaaS de gestion de projet',
    year: '2023',
    description:
      'Kanban collaboratif multi-tenant, rôles et permissions fins, recherche full-text PostgreSQL et documentation OpenAPI complète.',
    tags: ['Multi-tenant', 'OpenAPI', 'Full-text', 'NgRx'],
    hue: 340,
    link: '#',
    repo: '#',
  },
];

export const experience = [
  {
    period: '2023 — Aujourd’hui',
    title: 'Développeur Full-Stack Java / Angular',
    company: 'Entreprise',
    text: 'Conception d’API REST Spring Boot, modélisation PostgreSQL, développement de modules Angular et mise en place de la CI/CD.',
  },
  {
    period: '2021 — 2023',
    title: 'Développeur Backend Java',
    company: 'Entreprise',
    text: 'Microservices Spring, sécurité Spring Security / JWT, tests JUnit & Mockito, optimisation de requêtes SQL.',
  },
  {
    period: '2019 — 2021',
    title: 'Formation & premiers projets',
    company: 'École / Université',
    text: 'Bases solides en algorithmique, POO, bases de données relationnelles et développement web.',
  },
];
