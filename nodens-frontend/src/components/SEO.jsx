import { useLanguage } from '../i18n/LanguageContext';
import { SITE_URL, LANGS, absoluteUrl } from '../i18n/locale';
import { SOCIAL_URLS } from '../data/socialLinks';
import PageMeta from './PageMeta';
import { JsonLd } from './StructuredData';
import { ORGANIZATION_ID } from '../lib/schema';

/** Homepage: who NodensCare is. No ratings here: Google bans a business marking up its own reviews. */
export default function SEO() {
  const { lang, t } = useLanguage();

  return (
    <>
      <PageMeta title={t.meta.title} description={t.meta.description} path="/" />
      <JsonLd
        graph={[
          {
            '@type': 'MedicalOrganization',
            '@id': ORGANIZATION_ID,
            name: 'NodensCare',
            alternateName: ['Nodens Care', 'نودنزكير'],
            url: `${SITE_URL}/`,
            logo: `${SITE_URL}/apple-touch-icon.png`,
            description: t.meta.description,
            telephone: '+905546745516',
            email: 'info@nodenscare.com',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Karat 34, Yenibosna Merkez, Kat 11',
              addressLocality: 'Bahçelievler',
              addressRegion: 'İstanbul',
              postalCode: '34100',
              addressCountry: 'TR',
            },
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'customer service',
              telephone: '+905546745516',
              url: SOCIAL_URLS.whatsapp,
              availableLanguage: LANGS,
            },
            sameAs: ['instagram', 'facebook', 'linkedin', 'youtube', 'tiktok'].map((k) => SOCIAL_URLS[k]),
          },
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: absoluteUrl(lang, '/'),
            name: 'NodensCare',
            publisher: { '@id': ORGANIZATION_ID },
            inLanguage: lang,
          },
        ]}
      />
    </>
  );
}
