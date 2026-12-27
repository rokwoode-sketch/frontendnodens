import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGS, absoluteUrl } from '../i18n/locale';
import { siteImages } from '../data/siteImages';
import { toAbsolute } from '../lib/schema';

const OG_LOCALES = { en: 'en_US', fr: 'fr_FR', ar: 'ar_MA', es: 'es_ES' };

/** Search results cut descriptions near 160 characters: end on a whole word. */
function clip(text, max = 160) {
  if (!text || text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[\s,;:—–-]+$/, '')}…`;
}

/** Per-page title, description, canonical, language alternates and share preview. */
export default function PageMeta({ title, description, path, image, type = 'website', noindex = false, englishOnly = false }) {
  const { lang } = useLanguage();
  // The router strips the language prefix, so this is the language-neutral path.
  const { pathname } = useLocation();
  const page = path ?? pathname;
  // Untranslated text under /fr, /ar, /es points search engines at the English original.
  const canonical = absoluteUrl(englishOnly ? 'en' : lang, page);
  const alternates = noindex || englishOnly ? [] : LANGS;
  const desc = clip(description);
  const shareImage = toAbsolute(image || siteImages.seoRegionalHub);

  return (
    <Helmet>
      {title ? <title>{title}</title> : null}
      {desc ? <meta name="description" content={desc} /> : null}
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, follow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      {noindex ? null : <link rel="canonical" href={canonical} />}
      {alternates.map((code) => (
        <link key={code} rel="alternate" hrefLang={code} href={absoluteUrl(code, page)} />
      ))}
      {alternates.length === 0 ? null : <link rel="alternate" hrefLang="x-default" href={absoluteUrl('en', page)} />}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="NodensCare" />
      <meta property="og:locale" content={OG_LOCALES[lang]} />
      <meta property="og:url" content={canonical} />
      {title ? <meta property="og:title" content={title} /> : null}
      {desc ? <meta property="og:description" content={desc} /> : null}
      <meta property="og:image" content={shareImage} />
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
}
