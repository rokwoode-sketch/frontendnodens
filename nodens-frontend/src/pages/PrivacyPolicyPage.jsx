import PageMeta from '../components/PageMeta';
import PageHeader from '../components/PageHeader';
import { useLanguage } from '../i18n/LanguageContext';

export default function PrivacyPolicyPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageMeta
        title="Privacy Policy | NodensCare Istanbul"
        description="How NodensCare handles your WhatsApp messages, health information and photos when you enquire about treatment in Istanbul."
        englishOnly
      />

      <PageHeader
        title="Privacy"
        titleAccent="Policy"
        subtitle="Nodens Care, Istanbul. Last updated: 20 December 2026"
        breadcrumbs={[{ label: t.footer.privacy }]}
      />

      <section className="inst-section bg-white">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 prose-legal">
          <p className="text-navy-600 text-base md:text-lg leading-[1.7] mb-10">
            This page explains what happens to your information when you contact Nodens Care on WhatsApp about dental treatment, hair transplants or plastic surgery.
          </p>

          <h2 className="font-serif text-2xl font-medium text-navy-950 tracking-tight mt-10 mb-3">Who is responsible</h2>
          <p className="text-navy-600 leading-[1.7] mb-4">
            TABRI TIBBI HIZMETLERI LIMITED SIRKETI (&quot;Nodens Care&quot;, &quot;we&quot;)
            <br />
            Address: Karat 34, Yenibosna Merkez, Kat 11, 34100 Bahcelievler/Istanbul, Turkey
            <br />
            Email:{' '}
            <a href="mailto:info@nodenscare.com" className="text-teal-medical hover:underline">
              info@nodenscare.com
            </a>
          </p>

          <h2 className="font-serif text-2xl font-medium text-navy-950 tracking-tight mt-10 mb-3">What we collect</h2>
          <ul className="list-disc pl-5 space-y-2 text-navy-600 leading-[1.7] mb-4">
            <li>Your name, WhatsApp number, language and the messages you send us.</li>
            <li>What you tell us about the treatment you want and when you would like to travel.</li>
            <li>Depending on the treatment: your age, height, weight, photos and X-rays.</li>
            <li>Health information, such as illnesses, medication and allergies. We ask for your permission before these questions, and you can refuse to answer them.</li>
          </ul>

          <h2 className="font-serif text-2xl font-medium text-navy-950 tracking-tight mt-10 mb-3">Why we use it</h2>
          <ul className="list-disc pl-5 space-y-2 text-navy-600 leading-[1.7] mb-4">
            <li>To answer you and understand what you need.</li>
            <li>So that our medical team can prepare a personal answer or treatment plan.</li>
            <li>To arrange your visit and stay in contact about your request.</li>
          </ul>
          <p className="text-navy-600 leading-[1.7] mb-4">
            We rely on your consent for health information and photos. For the rest, we use your information because you asked us to contact you about a treatment, and to meet our legal duties. We do not sell your information or use your health details for advertising.
          </p>

          <h2 className="font-serif text-2xl font-medium text-navy-950 tracking-tight mt-10 mb-3">Automatic messages</h2>
          <p className="text-navy-600 leading-[1.7] mb-4">
            The first questions on WhatsApp are sent by our automatic assistant. It does not make medical decisions. You can ask for a person at any time.
          </p>

          <h2 className="font-serif text-2xl font-medium text-navy-950 tracking-tight mt-10 mb-3">Who can see it</h2>
          <ul className="list-disc pl-5 space-y-2 text-navy-600 leading-[1.7] mb-4">
            <li>Our staff and the medical professionals who work on your request.</li>
            <li>WhatsApp (Meta), which carries the messages under its own privacy policy.</li>
            <li>Cloudflare, which passes the incoming WhatsApp messages securely to our system.</li>
            <li>Authorities, if the law requires it.</li>
          </ul>
          <p className="text-navy-600 leading-[1.7] mb-4">
            If we start using another outside service for your information, including an artificial intelligence service, we will name it on this page first.
          </p>
          <p className="text-navy-600 leading-[1.7] mb-4">
            We are in Turkey, and these companies may process information in other countries.
          </p>

          <h2 className="font-serif text-2xl font-medium text-navy-950 tracking-tight mt-10 mb-3">How we protect it</h2>
          <p className="text-navy-600 leading-[1.7] mb-4">
            Messages, health answers and photos are stored encrypted in our own system, which is protected by a password.
          </p>

          <h2 className="font-serif text-2xl font-medium text-navy-950 tracking-tight mt-10 mb-3">How long we keep it</h2>
          <p className="text-navy-600 leading-[1.7] mb-4">
            We keep your information for as long as we need it to handle your request, to treat you and to meet our legal duties. You can ask us to delete it earlier. Copies in our backups are removed later, when the backups are replaced. We may have to keep medical records for the period set by law.
          </p>

          <h2 className="font-serif text-2xl font-medium text-navy-950 tracking-tight mt-10 mb-3">Your rights</h2>
          <p className="text-navy-600 leading-[1.7] mb-4">
            You can ask us to show you your information, correct it, delete it, or send you a copy. You can withdraw your consent at any time. You can also complain to the data protection authority in Turkey (KVKK) or in your own country.
          </p>

          <h2
            id="delete"
            className="font-serif text-2xl font-medium text-navy-950 tracking-tight mt-10 mb-3 scroll-mt-28"
          >
            How to delete your information
          </h2>
          <p className="text-navy-600 leading-[1.7] mb-4">
            Write to{' '}
            <a href="mailto:info@nodenscare.com" className="text-teal-medical hover:underline">
              info@nodenscare.com
            </a>{' '}
            from any address, or send us a WhatsApp message with the words &quot;delete my data&quot;. Tell us the WhatsApp number you used. To stop receiving messages, write &quot;stop&quot; on WhatsApp.
          </p>

          <h2 className="font-serif text-2xl font-medium text-navy-950 tracking-tight mt-10 mb-3">Under 18</h2>
          <p className="text-navy-600 leading-[1.7] mb-4">
            We do not knowingly collect health information or photos from people under 18 without a parent or guardian. If you are under 18, please ask them to write to us.
          </p>

          <h2 className="font-serif text-2xl font-medium text-navy-950 tracking-tight mt-10 mb-3">Changes</h2>
          <p className="text-navy-600 leading-[1.7] mb-4">
            If we change this policy, we publish the new version on this page with a new date.
          </p>
        </div>
      </section>
    </>
  );
}
