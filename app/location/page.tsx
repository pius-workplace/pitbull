import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/animation/Reveal';
import { LocationSection } from '@/components/sections/LocationSection';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { SITE, whatsappLink } from '@/lib/constants';

export const metadata: Metadata = pageMetadata({
  title: 'Find PITBULL in Utawala',
  description:
    'PITBULL Fitness Club, PX3M+JMQ, Utawala, Nairobi. Get directions, contact the team and plan your visit.',
  path: '/location',
});

export default function LocationPage() {
  return (
    <>
      <PageHero
        eyebrow="LOCATION"
        title={<>YOUR NEXT SESSION<br />STARTS IN <em>UTAWALA.</em></>}
        copy="Find the gym, get directions and contact the team before your visit."
        tone="light"
      />

      <LocationSection />

      <section className="section section--charcoal location-page">
        <div className="container location-page__grid">
          <Reveal>
            <span className="eyebrow">VISITING INFORMATION</span>
            <h2>COME READY.<br /><em>ASK ANYTHING.</em></h2>
            <p>
              The team can confirm opening hours, answer questions about membership and help you find the
              easiest route to the gym. Bring training shoes, water and a willingness to work.
            </p>
          </Reveal>

          <Reveal className="location-page__methods" delay={0.08} stagger>
            <div className="contact-method" data-reveal-item>
              <span>Address</span>
              <strong>{SITE.plusCode}, {SITE.location}</strong>
            </div>
            <div className="contact-method" data-reveal-item>
              <span>Directions</span>
              <a href={SITE.maps.directions} target="_blank" rel="noopener noreferrer">
                <MapPin size={16} aria-hidden="true" /> OPEN GOOGLE MAPS <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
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
              <a href={whatsappLink("Hello PITBULL Gym, I'd like directions to the gym.")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={16} /> CHAT WITH THE TEAM <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="contact-method" data-reveal-item>
              <span>Email</span>
              <a href={`mailto:${SITE.email}`}><Mail size={16} aria-hidden="true" /> {SITE.email}</a>
            </div>
            <div className="contact-method" data-reveal-item>
              <span>Opening hours</span>
              {SITE.hours.map((hours) => (
                <strong key={hours.days}>{hours.days}: {hours.time}</strong>
              ))}
            </div>
            <div className="contact-method" data-reveal-item>
              <span>More</span>
              <Link href="/contact">
                SEND AN ENQUIRY <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
