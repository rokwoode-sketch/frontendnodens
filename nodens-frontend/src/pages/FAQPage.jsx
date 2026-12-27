import PageMeta from '../components/PageMeta';
import { JsonLd } from '../components/StructuredData';
import { faqNode } from '../lib/schema';
import PageHeader from '../components/PageHeader';
import FAQ from '../components/FAQ';
import { useLanguage } from '../i18n/LanguageContext';

export default function FAQPage() {
  const { t } = useLanguage();
  const p = t.pages.faq;

  return (
    <>
      <PageMeta title={p.metaTitle} description={p.metaDescription} />
      <JsonLd graph={[faqNode(t.faq.items)]} />
      <PageHeader
        title={p.title}
        titleAccent={p.titleAccent}
        subtitle={p.subtitle}
        breadcrumbs={[{ label: p.breadcrumb }]}
      />
      <FAQ />
    </>
  );
}
