import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../i18n/LanguageContext';
import { SITE_URL, absoluteUrl } from '../i18n/locale';
import { ORGANIZATION_ID, breadcrumbNode, euroFrom, faqNode } from '../lib/schema';

/** One JSON-LD block per page, built only from content the visitor can also see. */
export function JsonLd({ graph }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph.filter(Boolean) });
  return (
    <Helmet>
      <script type="application/ld+json">{json.replace(/</g, '\\u003c')}</script>
    </Helmet>
  );
}

/** Service pages: every treatment with its starting price, plus the page's questions. */
export function ServiceSchema({ page, path, items, faqs = [] }) {
  const { lang, t } = useLanguage();
  const url = absoluteUrl(lang, path);
  const allFaqs = [...items.flatMap((item) => item.faqs || []), ...faqs];

  return (
    <JsonLd
      graph={[
        breadcrumbNode(lang, t.nav.home, [{ name: page.breadcrumb, path }]),
        ...items.map((item) => {
          const min = euroFrom(item.price);
          return {
            '@type': 'Service',
            '@id': `${url}#${item.id}`,
            name: item.title,
            description: item.description || item.desc,
            url: `${url}#${item.id}`,
            provider: { '@id': ORGANIZATION_ID, '@type': 'Organization', name: 'NodensCare', url: `${SITE_URL}/` },
            areaServed: 'Worldwide',
            ...(min && {
              offers: {
                '@type': 'Offer',
                priceSpecification: { '@type': 'PriceSpecification', minPrice: min, priceCurrency: 'EUR' },
              },
            }),
          };
        }),
        faqNode(allFaqs),
      ]}
    />
  );
}
