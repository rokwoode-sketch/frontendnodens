// URL-based languages: English lives at "/…", the others at "/fr/…", "/ar/…", "/es/…".
export const SITE_URL = 'https://www.nodenscare.com';
export const LANGS = ['en', 'fr', 'ar', 'es'];
export const DEFAULT_LANG = 'en';

export function langFromPath(pathname = '/') {
  const first = pathname.split('/')[1];
  return first !== DEFAULT_LANG && LANGS.includes(first) ? first : DEFAULT_LANG;
}

/** Router basename for a language ("" for English). */
export function basenameFor(lang) {
  return lang === DEFAULT_LANG ? '' : `/${lang}`;
}

/** "/fr/dental/" → "/dental" */
export function stripLang(pathname = '/') {
  const base = basenameFor(langFromPath(pathname));
  return (pathname.slice(base.length) || '/').replace(/(.)\/+$/, '$1');
}

/** ("fr", "/dental") → "/fr/dental", ("fr", "/") → "/fr" */
export function localizedPath(lang, path = '/') {
  const clean = path === '/' ? '' : path.replace(/\/+$/, '');
  return `${basenameFor(lang)}${clean}` || '/';
}

export function absoluteUrl(lang, path = '/') {
  return `${SITE_URL}${localizedPath(lang, path)}`;
}
