import { defineConfig, type Plugin } from 'vite';
import { profile, stack, projects, experience } from './src/data/profile';
import { contentMap, hrefMap, fullName } from './src/render';

const url = profile.siteUrl.replace(/\/$/, '');
const title = `${fullName} — Développeur Full-Stack Java / Spring Boot · Angular · PostgreSQL`;
const description = `${fullName} (Tresor Mufalme), ingénieur en systèmes d’information de gestion et développeur Full-Stack Java / Spring Boot, PostgreSQL, Angular et Next.js, basé à Bukavu (RD Congo), disponible en remote. Portfolio, projets (openIFMIS, AGTPC, TrackPro Athletics, DEPARTOUT) et contact.`;
const ogImage = `${url}/og-image.png`;
const today = new Date().toISOString().slice(0, 10);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const sameAs = [profile.links.github, profile.links.linkedin, profile.links.x];
const skills = [...new Set(stack.flatMap((g) => g.items))];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${url}/#person`,
      name: fullName,
      givenName: profile.firstName,
      familyName: profile.lastName,
      alternateName: profile.alternateNames,
      jobTitle: 'Développeur Full-Stack Java / Spring Boot',
      description,
      url: `${url}/`,
      image: { '@type': 'ImageObject', url: `${url}/img/tresor-mufalme-portrait.jpg`, width: 720, height: 900, caption: fullName },
      email: `mailto:${profile.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Bukavu', addressRegion: 'Sud-Kivu', addressCountry: 'CD' },
      nationality: { '@type': 'Country', name: 'République démocratique du Congo' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Institut Supérieur Pédagogique de Bukavu (ISP-Bukavu)' },
      worksFor: { '@type': 'Organization', name: 'openIFMIS' },
      knowsAbout: skills,
      knowsLanguage: ['fr', 'en', 'sw', 'es'],
      sameAs,
    },
    {
      '@type': 'ProfilePage',
      '@id': `${url}/#profile`,
      url: `${url}/`,
      name: title,
      inLanguage: 'fr',
      dateModified: today,
      mainEntity: { '@id': `${url}/#person` },
      hasPart: projects.map((p) => ({ '@type': 'CreativeWork', name: p.title, description: p.description, keywords: p.tags.join(', ') })),
    },
    { '@type': 'WebSite', '@id': `${url}/#website`, url: `${url}/`, name: fullName, inLanguage: 'fr', publisher: { '@id': `${url}/#person` } },
  ],
};

const head = `
    <meta name="description" content="${esc(description)}" />
    <meta name="author" content="${fullName}" />
    <meta name="keywords" content="${esc([fullName, ...profile.alternateNames, 'développeur Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'Full-Stack', 'Bukavu', 'RD Congo', 'portfolio'].join(', '))}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <link rel="canonical" href="${url}/" />
    <link rel="alternate" type="text/plain" href="${url}/llms.txt" title="LLMs.txt" />
    <meta property="og:type" content="profile" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:site_name" content="${fullName}" />
    <meta property="og:url" content="${url}/" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="profile:first_name" content="${profile.firstName}" />
    <meta property="profile:last_name" content="${profile.lastName}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="${profile.twitter}" />
    <meta name="twitter:creator" content="${profile.twitter}" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${ogImage}" />${process.env.GOOGLE_SITE_VERIFICATION ? `\n    <meta name="google-site-verification" content="${process.env.GOOGLE_SITE_VERIFICATION}" />` : ''}${process.env.BING_SITE_VERIFICATION ? `\n    <meta name="msvalidate.01" content="${process.env.BING_SITE_VERIFICATION}" />` : ''}
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;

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

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>
  <url><loc>${url}/llms.txt</loc><lastmod>${today}</lastmod><priority>0.5</priority></url>
</urlset>
`;

const llms = `# ${fullName}

> ${fullName} (aussi écrit « Tresor Mufalme ») est un ingénieur en systèmes d’information de gestion et développeur Full-Stack Java / Spring Boot, basé à Bukavu (RD Congo), ouvert au travail en remote. Site officiel : ${url}/

## Profil
${profile.about.join('\n\n')}

- Rôle : ${profile.role}
- Localisation : ${profile.location}
- Langues : français, anglais, kiswahili (langue maternelle), espagnol (notions)
- Contact : ${profile.email}
- GitHub : ${profile.links.github}
- LinkedIn : ${profile.links.linkedin}
- X / Twitter : ${profile.links.x}

## Compétences
${stack.map((g) => `- ${g.group} : ${g.items.join(', ')}`).join('\n')}

## Projets
${projects.map((p) => `- **${p.title}** (${p.kind}, ${p.year}) : ${p.description} Technologies : ${p.tags.join(', ')}.`).join('\n')}

## Parcours
${experience.map((e) => `- ${e.period} — ${e.title}, ${e.company}. ${e.text}`).join('\n')}

## Liens
- [Portfolio](${url}/)
- [CV (PDF)](${url}/${profile.links.cv.replace(/^\.\//, '')})
`;

function seo(): Plugin {
  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      // 1. pré-rendu du contenu dans les éléments vides data-<clé>
      for (const [key, value] of Object.entries(contentMap())) {
        const re = new RegExp(`(<([a-z0-9]+)\\b[^>]*\\sdata-${key}(?:[\\s=][^>]*)?>)(\\s*)(</\\2>)`);
        html = html.replace(re, `$1${value}$4`);
      }
      // 2. liens
      for (const [key, href] of Object.entries(hrefMap())) {
        html = html.replace(new RegExp(`<a((?:(?!>)[\\s\\S])*?\\sdata-${key}\\b)`), `<a href="${href}"$1`);
      }
      // 3. balises <head>
      html = html
        .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
        .replace(/\s*<meta name="description"[^>]*>/, '')
        .replace(/\s*<meta property="og:[^>]*>/g, '')
        .replace('</head>', `${head}\n  </head>`);
      return html;
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llms });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [seo()],
  build: { chunkSizeWarningLimit: 900 },
});
