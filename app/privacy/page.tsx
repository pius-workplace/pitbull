import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/animation/Reveal';
import { SITE } from '@/lib/constants';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy',
  description: 'How PITBULL Fitness Club handles enquiry information submitted through this website.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL"
        title={<>PRIVACY<br /><em>POLICY.</em></>}
        copy="A short explanation of what happens to the information you send through this website."
        tone="charcoal"
      />

      <section className="section section--light">
        <div className="container simple-legal">
          <Reveal>
            <h2>Enquiry information</h2>
            <p>
              When you submit an enquiry form, we collect the name, phone number, optional email
              address, enquiry topic and message you provide. This information is used to respond to
              your enquiry. Where the website database is available, enquiries are stored in the
              club&apos;s contact inquiry records; otherwise the form directs you to WhatsApp or phone
              contact.
            </p>

            <h2>What we do not do</h2>
            <p>
              We do not sell enquiry details. We do not publish member names, photographs or
              testimonials without approval and permission. This website does not set advertising
              cookies.
            </p>

            <h2>Third-party services</h2>
            <p>
              WhatsApp and Google Maps are external services. When you open those links, their own
              privacy terms apply. Embedded map content is served by Google.
            </p>

            <h2>Contact</h2>
            <p>
              For questions about your information, contact PITBULL Fitness Club on{' '}
              <a href={SITE.phones[0].href}>{SITE.phones[0].display}</a> or via{' '}
              <a href={SITE.whatsapp.base}>WhatsApp</a>.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
