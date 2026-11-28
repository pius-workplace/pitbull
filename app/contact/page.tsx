import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/animation/Reveal';
import { EnquiryForm } from '@/components/ui/EnquiryForm';
import { MapEmbed } from '@/components/ui/MapEmbed';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { SITE, whatsappLink } from '@/lib/constants';
import { enquiryTopics } from '@/lib/site-data';

export const metadata: Metadata = pageMetadata({
  title: 'Contact PITBULL Fitness Club',
  description:
    'Contact PITBULL Gym in Utawala, Nairobi. Membership enquiries, visits, training questions and business contacts.',
  path: '/contact',
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const params = await searchParams;
  const topic = enquiryTopics.some((item) => item.value === params.topic) ? params.topic! : 'general';

  return (
    <>
      <PageHero
        eyebrow="CONTACT"
        title={<>TALK TO<br /><em>PITBULL.</em></>}
        copy="Ask about membership, plan a visit, enquire about training or reach the team with a business question."
        tone="light"
      />

      <section className="section section--light">
        <div className="container contact-layout">
          <Reveal className="contact-methods" stagger>
            <div className="contact-method" data-reveal-item>
              <span>Phone</span>
              {SITE.phones.map((phone) => (
                <a key={phone.href} href={phone.href}>
                  <Phone size={16} aria-hidden="true" /> {phone.display}
                </a>
              ))}
            </div>
            <div className="contact-method" data-reveal-item>
              <span>WhatsApp</span>
              <a href={whatsappLink("Hello PITBULL Gym, I have a question for the team.")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={16} /> {SITE.whatsapp.display}
              </a>
            </div>
            <div className="contact-method" data-reveal-item>
              <span>Location</span>
              <a href={SITE.maps.directions} target="_blank" rel="noopener noreferrer">
                <MapPin size={16} aria-hidden="true" /> {SITE.plusCode}, {SITE.location}
              </a>
            </div>
            <div className="contact-method" data-reveal-item>
              <span>Email</span>
              <a href={`mailto:${SITE.email}`}><Mail size={16} aria-hidden="true" /> {SITE.email}</a>
            </div>
            <div className="contact-method" data-reveal-item>
              <span>Enquiries</span>
              <strong>MEMBERSHIP / VISITS / TRAINING / BUSINESS</strong>
            </div>
            <div className="contact-method" data-reveal-item>
              <span>Opening hours</span>
              <div className="contact-method__hours">
                {SITE.hours.map((hours) => (
                  <strong key={hours.days}>{hours.days}: {hours.time}</strong>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <EnquiryForm defaultTopic={topic} heading="SEND A MESSAGE" />
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container split">
          <Reveal className="split__copy">
            <span className="eyebrow">FIND THE GYM</span>
            <h2>SEE YOU<br /><em>IN UTAWALA.</em></h2>
            <p>Open the map for directions, or call the team if you need help finding the gym.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 32 }}>
              <Button href={SITE.maps.directions} variant="primary">GET DIRECTIONS</Button>
              <Button href="/location" variant="outline">VISIT DETAILS</Button>
            </div>
          </Reveal>
          <Reveal variant="clip" delay={0.08}>
            <MapEmbed />
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
