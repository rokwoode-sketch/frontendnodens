// Turns the built app into one complete HTML file per page and language, and
// writes sitemap.xml, llms.txt and the language copies of the legacy redirects.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const app = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')));
const { LANGS, absoluteUrl, localizedPath, dictionaries, doctors, getAllStaticPosts, render } = app;

const posts = getAllStaticPosts('en');
const pages = [
  '/', '/hair-transplant', '/dental', '/plastic-surgery', '/complex-treatments', '/packages',
  '/doctors', ...doctors.map((d) => `/doctors/${d.slug}`),
  '/results', '/about', '/faq', '/contact', '/privacy-policy',
  '/blog', ...posts.map((p) => `/blog/${p.slug}`),
];

// ── HTML ─────────────────────────────────────────────────────────────────────
const template = await readFile(path.join(dist, 'index.html'), 'utf8');
for (const marker of ['<!--app-head-->', '<!--app-html-->']) {
  if (!template.includes(marker)) throw new Error(`dist/index.html lost its ${marker} marker`);
}

// React emits <title>, <meta> and <link> ahead of the page markup; they belong in <head>.
const HEAD_TAGS = /^(?:<title[^>]*>[^<]*<\/title>|<meta[^>]*>|<link[^>]*>)+/;

for (const lang of LANGS) {
  for (const page of pages) {
    const html = await render(lang, page);
    const head = html.match(HEAD_TAGS)?.[0] ?? '';
    const body = html.slice(head.length);
    const where = localizedPath(lang, page);
    if (!/<title/.test(head) || !/rel="canonical"/.test(head)) throw new Error(`${where}: no title or canonical`);
    if (!/<h1/.test(body)) throw new Error(`${where}: page content is missing`);

    const { dir } = dictionaries[lang];
    const out = template
      .replace('<html lang="en">', () => `<html lang="${lang}" dir="${dir}">`)
      .replace('<body>', () => (dir === 'rtl' ? '<body class="rtl">' : '<body>'))
      .replace('<!--app-head-->', () => head)
      .replace('<!--app-html-->', () => body);
    // "about.html" is served at /about without a redirect; "about/index.html" would not be.
    const file = path.join(dist, where === '/' ? 'index.html' : `${where}.html`);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, out);
  }
}

// ── sitemap.xml ──────────────────────────────────────────────────────────────
const published = new Map(posts.map((p) => [`/blog/${p.slug}`, p.published_at.slice(0, 10)]));
const ENGLISH_ONLY = new Set(['/privacy-policy']);
const urls = pages.flatMap((page) => (ENGLISH_ONLY.has(page) ? ['en'] : LANGS).map((lang) => [
  '  <url>',
  `    <loc>${absoluteUrl(lang, page)}</loc>`,
  ...(published.has(page) ? [`    <lastmod>${published.get(page)}</lastmod>`] : []),
  ...(ENGLISH_ONLY.has(page) ? [] : [...LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${absoluteUrl(l, page)}"/>`),
  `    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl('en', page)}"/>`]),
  '  </url>',
].join('\n')));
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);

// ── llms.txt ─────────────────────────────────────────────────────────────────
const en = dictionaries.en;
const cards = en.procedureCards;
const link = (title, page, note) => `- [${title}](${absoluteUrl('en', page)})${note ? `: ${note}` : ''}`;
const priced = (items, page) => items.filter((i) => i.price).map((i) => `- [${i.title}](${absoluteUrl('en', page)}#${i.id}): ${i.price}`);
await writeFile(path.join(dist, 'llms.txt'), `# NodensCare

> ${en.pages.about.metaDescription}

- Location: Karat 34, Yenibosna Merkez, Kat 11, Bahçelievler, Istanbul, Turkey
- WhatsApp and phone: +90 554 674 5516
- Email: info@nodenscare.com
- Languages: English, French, Arabic, Spanish

## Treatments and listed prices

${[
    ...priced(cards.hair.techniques, '/hair-transplant'),
    ...priced(cards.dental.procedures, '/dental'),
    ...priced(cards.plastic.procedures, '/plastic-surgery'),
    link('Cancer treatment, organ transplant and IVF', '/complex-treatments', 'priced after a medical review'),
  ].join('\n')}

${en.treatments.priceNote} ${en.treatments.priceLinkText}.

## Main pages

${[
    link('About', '/about'), link('Packages and prices', '/packages'), link('Before and after results', '/results'),
    link('Frequently asked questions', '/faq'), link('Contact', '/contact'),
  ].join('\n')}

## Doctors

${doctors.map((d) => link(d.translations.en.name, `/doctors/${d.slug}`, d.translations.en.title)).join('\n')}

## Patient guides

${posts.map((p) => link(p.title, `/blog/${p.slug}`, p.meta_description)).join('\n')}

## Frequently asked questions

${en.faq.items.map(({ q, a }) => `### ${q}\n\n${a}`).join('\n\n')}

## Other languages

- [Français](${absoluteUrl('fr', '/')})
- [العربية](${absoluteUrl('ar', '/')})
- [Español](${absoluteUrl('es', '/')})
`);

// ── legacy redirects per language ────────────────────────────────────────────
const file = path.join(dist, '_redirects');
const rules = (await readFile(file, 'utf8'))
  .split(/\r?\n/).filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.trim().split(/\s+/));
const all = LANGS.flatMap((l) => rules.map(([from, to, code]) => [
  l === 'en' ? from : `/${l}${from}`, localizedPath(l, to), code,
]));
// Cloudflare counts every rule after the first splat as "dynamic" (max 100), so splats go last.
const isSplat = ([from]) => from.includes('*');
const sorted = [...all.filter((r) => !isSplat(r)), ...all.filter(isSplat)];
await writeFile(file, `${sorted.map((r) => r.join(' ')).join('\n')}\n`);

await rm(path.join(root, 'dist-ssr'), { recursive: true });
console.log(`Prerendered ${pages.length * LANGS.length} pages (${pages.length} × ${LANGS.join(', ')}), ${sorted.length} redirects`);
