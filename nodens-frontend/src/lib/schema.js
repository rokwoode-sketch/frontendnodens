import { SITE_URL, absoluteUrl } from '../i18n/locale.js';

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function toAbsolute(url) {
  return url?.startsWith('/') ? `${SITE_URL}${url}` : url;
}

export function faqNode(items) {
  if (!items?.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

/** crumbs: [{ name, path }] after the home page */
export function breadcrumbNode(lang, homeLabel, crumbs) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: homeLabel, path: '/' }, ...crumbs].map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: absoluteUrl(lang, path),
    })),
  };
}

/** "€3,500 / $4,000", "3 500 € / …", "€200–350 …" → lowest euro price, or null */
export function euroFrom(price = '') {
  const m = price.match(/€\s?(\d[\d.,\s\u00a0\u202f]*)/) || price.match(/(\d[\d.,\s\u00a0\u202f]*)(?:[–-]\s?\d[\d.,\s\u00a0\u202f]*)?\s?(?:€|يورو)/);
  const digits = m?.[1].replace(/\D/g, '');
  return digits ? Number(digits) : null;
}
