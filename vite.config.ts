import { defineConfig, type Plugin } from 'vite';
import { existsSync } from 'node:fs';
import { profile, stack, projects, experience } from './src/data/profile';
import { contentMap, hrefMap, fullName } from './src/render';
import { LANGS, locale, pagePath, tr, translateTemplate, langScript, type Lang } from './src/i18n';

// Le site existe en deux langues : français sur /, anglais sur /en/.
// index.html est un gabarit ({{t:clé}}, {{lang}}, {{lang-switch}}) ; ce plugin produit
// au build dist/index.html (fr) et dist/en/index.html (en), entièrement pré-rendus.

const url = profile.siteUrl.replace(/\/$/, '');
const pageUrl = (lang: Lang) => `${url}${pagePath(lang)}`;
const buildTime = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
const today = buildTime.slice(0, 10);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// Image de partage : une capture par langue si elle existe (public/og-image-en.png), sinon celle en français.
const ogImage = (lang: Lang) => (lang !== 'fr' && existsSync(`public/og-image-${lang}.png`) ? `${url}/og-image-${lang}.png` : `${url}/og-image.png`);

const projectNames = 'openIFMIS, AGTPC, TrackPro Athletics, DEPARTOUT';
const seoText: Record<Lang, { title: string; description: string; jobTitle: string; keywords: string[]; region: string; country: string; school: string }> = {
  fr: {
    title: `${fullName} — Développeur Full-Stack Java / Spring Boot · Angular · PostgreSQL`,
    description: `${fullName} (Tresor Mufalme), ingénieur en systèmes d’information de gestion et développeur Full-Stack Java / Spring Boot, PostgreSQL, Angular et Next.js, basé à Bukavu (RD Congo), disponible en remote. Portfolio, projets (${projectNames}) et contact.`,
    jobTitle: 'Développeur Full-Stack Java / Spring Boot',
    keywords: ['développeur Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Full-Stack', 'Bukavu', 'RD Congo', 'portfolio'],
    region: 'Sud-Kivu',
    country: 'République démocratique du Congo',
    school: 'Institut Supérieur Pédagogique de Bukavu (ISP-Bukavu)',
  },
  en: {
    title: `${fullName} — Full-Stack Java / Spring Boot Developer · Angular · PostgreSQL`,
    description: `${fullName} (Tresor Mufalme), management information systems engineer and Full-Stack Java / Spring Boot, PostgreSQL, Angular and Next.js developer, based in Bukavu (DR Congo), available for remote work. Portfolio, projects (${projectNames}) and contact.`,
    jobTitle: 'Full-Stack Java / Spring Boot Developer',
    keywords: ['Java developer', 'Spring Boot', 'Angular', 'PostgreSQL', 'Full-Stack', 'Bukavu', 'DR Congo', 'portfolio'],
    region: 'South Kivu',
    country: 'Democratic Republic of the Congo',
    school: 'Higher Pedagogical Institute of Bukavu (ISP-Bukavu)',
  },
};

const sameAs = [profile.links.github, profile.links.linkedin, profile.links.x];
const llmsPath = (lang: Lang) => `${pagePath(lang)}llms.txt`;

function jsonLd(lang: Lang) {
  const s = seoText[lang];
  const skills = [...new Set(stack.flatMap((g) => g.items.map((i) => tr(i, lang))))];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${url}/#person`,
        name: fullName,
        givenName: profile.firstName,
        familyName: profile.lastName,
        alternateName: profile.alternateNames,
        jobTitle: s.jobTitle,
        description: s.description,
        url: `${url}/`,
        image: { '@type': 'ImageObject', url: `${url}/img/tresor-mufalme-portrait.jpg`, width: 720, height: 900, caption: fullName },
        email: `mailto:${profile.email}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Bukavu', addressRegion: s.region, addressCountry: 'CD' },
        nationality: { '@type': 'Country', name: s.country },
        alumniOf: { '@type': 'CollegeOrUniversity', name: s.school },
        worksFor: { '@type': 'Organization', name: 'openIFMIS' },
        knowsAbout: skills,
        knowsLanguage: ['fr', 'en', 'sw', 'es'],
        sameAs,
      },
      {
        '@type': 'ProfilePage',
        '@id': `${pageUrl(lang)}#profile`,
        url: pageUrl(lang),
        name: s.title,
        inLanguage: lang,
        dateModified: buildTime,
        mainEntity: { '@id': `${url}/#person` },
        hasPart: projects.map((p) => ({
          '@type': 'CreativeWork',
          name: p.title,
          description: tr(p.description, lang),
          keywords: p.tags.map((t) => tr(t, lang)).join(', '),
        })),
      },
      { '@type': 'WebSite', '@id': `${url}/#website`, url: `${url}/`, name: fullName, inLanguage: LANGS, publisher: { '@id': `${url}/#person` } },
    ],
  };
}

function head(lang: Lang) {
  const s = seoText[lang];
  const alternates = [
    ...LANGS.map((l) => `\n    <link rel="alternate" hreflang="${l}" href="${pageUrl(l)}" />`),
    `\n    <link rel="alternate" hreflang="x-default" href="${pageUrl('fr')}" />`,
  ].join('');
  const otherLocales = LANGS.filter((l) => l !== lang)
    .map((l) => `\n    <meta property="og:locale:alternate" content="${locale[l].og}" />`)
    .join('');
  return `
    <meta name="description" content="${esc(s.description)}" />
    <meta name="author" content="${fullName}" />
    <meta name="keywords" content="${esc([fullName, ...profile.alternateNames, ...s.keywords].join(', '))}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <link rel="canonical" href="${pageUrl(lang)}" />${alternates}
    <link rel="alternate" type="text/plain" href="${url}${llmsPath(lang)}" title="LLMs.txt" />
    <meta property="og:type" content="profile" />
    <meta property="og:locale" content="${locale[lang].og}" />${otherLocales}
    <meta property="og:site_name" content="${fullName}" />
    <meta property="og:url" content="${pageUrl(lang)}" />
    <meta property="og:title" content="${esc(s.title)}" />
    <meta property="og:description" content="${esc(s.description)}" />
    <meta property="og:image" content="${ogImage(lang)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="profile:first_name" content="${profile.firstName}" />
    <meta property="profile:last_name" content="${profile.lastName}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="${profile.twitter}" />
    <meta name="twitter:creator" content="${profile.twitter}" />
    <meta name="twitter:title" content="${esc(s.title)}" />
    <meta name="twitter:description" content="${esc(s.description)}" />
    <meta name="twitter:image" content="${ogImage(lang)}" />${process.env.GOOGLE_SITE_VERIFICATION ? `\n    <meta name="google-site-verification" content="${process.env.GOOGLE_SITE_VERIFICATION}" />` : ''}${process.env.BING_SITE_VERIFICATION ? `\n    <meta name="msvalidate.01" content="${process.env.BING_SITE_VERIFICATION}" />` : ''}
    <script type="application/ld+json">${JSON.stringify(jsonLd(lang))}</script>`;
}

/** Sélecteur FR / EN (liens normaux : fonctionne aussi sans JavaScript). */
function langSwitch(lang: Lang) {
  const names: Record<Lang, string> = { fr: 'Français', en: 'English' };
  return LANGS.map(
    (l) =>
      `<a href="${pagePath(l)}" hreflang="${l}" lang="${l}" data-lang="${l}" title="${names[l]}"${l === lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`
  ).join('<span aria-hidden="true">/</span>');
}

/** Gabarit index.html → page complète dans une langue. */
function renderPage(template: string, lang: Lang) {
  let html = translateTemplate(template, lang).replace('{{lang}}', lang).replace('{{lang-switch}}', langSwitch(lang));
  // 1. pré-rendu du contenu dans les éléments vides data-<clé>
  for (const [key, value] of Object.entries(contentMap(lang))) {
    const re = new RegExp(`(<([a-z0-9]+)\\b[^>]*\\sdata-${key}(?:[\\s=][^>]*)?>)(\\s*)(</\\2>)`);
    html = html.replace(re, (_m, open: string, _tag: string, _ws: string, close: string) => `${open}${value}${close}`);
  }
  // 2. liens
  for (const [key, href] of Object.entries(hrefMap())) {
    html = html.replace(new RegExp(`<a((?:(?!>)[\\s\\S])*?\\sdata-${key}\\b)`), `<a href="${href}"$1`);
  }
  // 3. balises <head> (le script de langue passe en premier, avant tout affichage)
  return html
    .replace(/(<meta charset="UTF-8" \/>)/, `$1\n    ${langScript(lang)}`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(seoText[lang].title)}</title>`)
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace(/\s*<meta property="og:[^>]*>/g, '')
    .replace('</head>', `${head(lang)}\n  </head>`);
}

const robots = `User-agent: *
Allow: /

# Robots des moteurs de recherche et des IA : bienvenue
User-agent: Googlebot
Allow: /
User-agent: Bingbot
Allow: /
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /

Sitemap: ${url}/sitemap.xml
`;

const hreflangLinks = [
  ...LANGS.map((l) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${pageUrl(l)}" />`),
  `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl('fr')}" />`,
].join('');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.map((l) => `  <url>\n    <loc>${pageUrl(l)}</loc>${hreflangLinks}\n    <lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${l === 'fr' ? '1.0' : '0.9'}</priority>\n  </url>`).join('\n')}
${LANGS.map((l) => `  <url><loc>${url}${llmsPath(l)}</loc><lastmod>${today}</lastmod><priority>0.5</priority></url>`).join('\n')}
</urlset>
`;

const cvUrl = `${url}/${profile.links.cv.replace(/^\.?\//, '')}`;

const llms: Record<Lang, string> = {
  fr: `# ${fullName}

> ${fullName} (aussi écrit « Tresor Mufalme ») est un ingénieur en systèmes d’information de gestion et développeur Full-Stack Java / Spring Boot, basé à Bukavu (RD Congo), ouvert au travail en remote. Site officiel : ${url}/ (English version: ${url}/en/)

## Profil
${profile.about.map((p) => tr(p, 'fr')).join('\n\n')}

- Rôle : ${tr(profile.role, 'fr')}
- Localisation : ${tr(profile.location, 'fr')}
- Langues : français, anglais, kiswahili (langue maternelle), espagnol (notions)
- Contact : ${profile.email}
- GitHub : ${profile.links.github}
- LinkedIn : ${profile.links.linkedin}
- X / Twitter : ${profile.links.x}

## Compétences
${stack.map((g) => `- ${g.group} : ${g.items.map((i) => tr(i, 'fr')).join(', ')}`).join('\n')}

## Projets
${projects.map((p) => `- **${p.title}** (${tr(p.kind, 'fr')}, ${p.year}) : ${tr(p.description, 'fr')} Technologies : ${p.tags.map((t) => tr(t, 'fr')).join(', ')}.`).join('\n')}

## Parcours
${experience.map((e) => `- ${tr(e.period, 'fr')} — ${tr(e.title, 'fr')}, ${tr(e.company, 'fr')}. ${tr(e.text, 'fr')}`).join('\n')}

## Liens
- [Portfolio](${url}/)
- [Portfolio in English](${url}/en/)
- [CV (PDF)](${cvUrl})
`,
  en: `# ${fullName}

> ${fullName} (also written "Tresor Mufalme") is a management information systems engineer and Full-Stack Java / Spring Boot developer based in Bukavu (DR Congo), open to remote work. Official website: ${url}/en/ (version française : ${url}/)

## Profile
${profile.about.map((p) => tr(p, 'en')).join('\n\n')}

- Role: ${tr(profile.role, 'en')}
- Location: ${tr(profile.location, 'en')}
- Languages: French, English, Kiswahili (native), Spanish (basic)
- Contact: ${profile.email}
- GitHub: ${profile.links.github}
- LinkedIn: ${profile.links.linkedin}
- X / Twitter: ${profile.links.x}

## Skills
${stack.map((g) => `- ${g.group}: ${g.items.map((i) => tr(i, 'en')).join(', ')}`).join('\n')}

## Projects
${projects.map((p) => `- **${p.title}** (${tr(p.kind, 'en')}, ${p.year}): ${tr(p.description, 'en')} Technologies: ${p.tags.map((t) => tr(t, 'en')).join(', ')}.`).join('\n')}

## Experience
${experience.map((e) => `- ${tr(e.period, 'en')} — ${tr(e.title, 'en')}, ${tr(e.company, 'en')}. ${tr(e.text, 'en')}`).join('\n')}

## Links
- [Portfolio (English)](${url}/en/)
- [Portfolio (French)](${url}/)
- [CV (PDF)](${cvUrl})
`,
};

function seo(): Plugin {
  return {
    name: 'portfolio-seo',
    enforce: 'post',
    // En développement : / en français, /en/ en anglais.
    transformIndexHtml(html, ctx) {
      if (!ctx.server) return html; // au build, voir generateBundle
      const lang: Lang = (ctx.originalUrl ?? ctx.path).startsWith('/en') ? 'en' : 'fr';
      return renderPage(html, lang);
    },
    generateBundle(_options, bundle) {
      const page = bundle['index.html'];
      if (!page || page.type !== 'asset') throw new Error('portfolio-seo : index.html introuvable dans le bundle');
      const template = typeof page.source === 'string' ? page.source : new TextDecoder().decode(page.source);
      page.source = renderPage(template, 'fr');
      for (const lang of LANGS.filter((l) => l !== 'fr')) {
        this.emitFile({ type: 'asset', fileName: `${lang}/index.html`, source: renderPage(template, lang) });
        this.emitFile({ type: 'asset', fileName: `${lang}/llms.txt`, source: llms[lang] });
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llms.fr });
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [seo()],
  build: { chunkSizeWarningLimit: 900 },
});
