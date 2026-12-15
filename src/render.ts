// Rendu HTML du contenu, partagé entre le navigateur (main.ts) et le build
// (vite.config.ts) : le HTML livré contient déjà tout le texte, lisible par
// Google et par les robots des IA, même sans JavaScript.
import { profile, stack, orbit, projects, experience } from './data/profile';
import { tr, t, type Lang } from './i18n';

export const fullName = `${profile.firstName} ${profile.lastName}`;

const link = (href: string, label: string) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;

/** Contenu de chaque élément portant l'attribut data-<clé>, dans la langue demandée. */
export function contentMap(lang: Lang): Record<string, string> {
  const x = (v: Parameters<typeof tr>[0]) => tr(v, lang);
  return {
    initials: profile.initials,
    fullname: fullName,
    'hero-name': fullName,
    role: x(profile.role),
    tagline: x(profile.tagline),
    location: x(profile.location),
    year: String(new Date().getFullYear()),
    'available-text': t(profile.available ? 'available' : 'employed', lang),
    'clock-label': `${t('clock', lang)} · ${profile.timezoneLabel}`,
    mail: profile.email,
    'scrub-words': x(profile.about[0])
      .split(' ')
      .map((w) => `<span class="w">${w}</span>`)
      .join(' '),
    'about-2': x(profile.about[1]),
    stats: profile.stats
      .map(
        (s) =>
          `<div class="stat"><strong><span data-stat="${s.value}" data-dec="${s.decimals ?? 0}">${s.value}</span><sup>${x(s.suffix)}</sup></strong><span>${x(s.label)}</span></div>`
      )
      .join(''),
    skills: stack
      .map((g) => `<div class="skill-group"><h3>${g.group}</h3><ul>${g.items.map((i) => `<li>${x(i)}</li>`).join('')}</ul></div>`)
      .join(''),
    orbit: orbit.map((o) => `<div class="orbit__item" style="--c:${o.color}">${o.name}</div>`).join(''),
    projects: projects
      .map(
        (p, k) => `
    <article class="project" style="--h:${p.hue}"${p.link ? ` data-cursor="${t('cursor.view', lang)}"` : ''}>
      <div class="project__visual" aria-hidden="true">
        <span class="project__num mono">${p.id}</span>
        <span class="project__year mono">${p.year}</span>
        <div class="mock">
          <div class="mock__bar"><i></i><i></i><i></i></div>
          <div class="mock__body">
            <div class="mock__side"><span></span><span></span><span></span><span></span><span></span></div>
            <div class="mock__main">
              <div class="kpi"></div><div class="kpi"></div><div class="kpi"></div>
              <div class="chart">${Array.from({ length: 9 }, (_, i) => `<i style="height:${25 + ((i * 37 + k * 23) % 70)}%"></i>`).join('')}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="project__body">
        <span class="project__kind mono">${x(p.kind)}</span>
        <h3 class="project__title">${p.title}</h3>
        <p class="project__desc">${x(p.description)}</p>
        <div class="tags">${p.tags.map((tag) => `<span>${x(tag)}</span>`).join('')}</div>
        ${p.link || p.repo ? `<div class="project__links">${p.link ? link(p.link, t('projects.demo', lang)) : ''}${p.repo ? link(p.repo, t('projects.code', lang)) : ''}</div>` : ''}
      </div>
      <div class="project__glare"></div>
    </article>`
      )
      .join(''),
    timeline: experience
      .map(
        (e) => `
    <div class="tl-item">
      <span class="tl-item__period mono">${x(e.period)}</span>
      <div><h3>${x(e.title)}</h3><h4>${x(e.company)}</h4><p>${x(e.text)}</p></div>
    </div>`
      )
      .join(''),
  };
}

/** Attributs href des liens. */
export function hrefMap(): Record<string, string> {
  return {
    mail: `mailto:${profile.email}`,
    github: profile.links.github,
    linkedin: profile.links.linkedin,
    cv: profile.links.cv,
  };
}
