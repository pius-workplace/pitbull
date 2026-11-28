import Link from 'next/link';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { Reveal } from '@/components/animation/Reveal';
import { MapEmbed } from '@/components/ui/MapEmbed';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { SITE, whatsappLink } from '@/lib/constants';

export function LocationSection() {
  return (
    <section className="section section--dark location" id="location" aria-labelledby="location-title">
      <div className="container location__grid">
        <div>
          <Reveal>
            <span className="eyebrow">FIND US</span>
            <h2 id="location-title">YOUR NEXT SESSION STARTS IN UTAWALA.</h2>
            <p>
              PITBULL Fitness Club is in Utawala, Nairobi. Use the map to plan your visit, or contact the
              team directly for directions and visiting details.
            </p>
          </Reveal>

          <Reveal className="location__details" delay={0.08} stagger>
            <div className="location__detail-row" data-reveal-item>
              <span>Address</span>
              <strong>{SITE.plusCode}, {SITE.location}</strong>
            </div>
            <div className="location__detail-row" data-reveal-item>
              <span>Call</span>
              <div>
                {SITE.phones.map((phone) => (
                  <a key={phone.href} href={phone.href}><Phone size={13} aria-hidden="true" /> {phone.display}</a>
                ))}
              </div>
            </div>
            <div className="location__detail-row" data-reveal-item>
              <span>WhatsApp</span>
              <a href={whatsappLink("Hello PITBULL Gym, I'd like directions to the gym.")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={14} /> {SITE.whatsapp.display}
              </a>
            </div>
            <div className="location__detail-row" data-reveal-item>
              <span>Hours</span>
              <div className="location__hours">
                {SITE.hours.map((hours) => (
                  <span key={hours.days}><b>{hours.days}</b> {hours.time}</span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="location__actions" delay={0.12}>
            <a className="btn btn--primary" href={SITE.maps.directions} target="_blank" rel="noopener noreferrer">
              <MapPin size={16} aria-hidden="true" /><span>GET DIRECTIONS</span>
            </a>
            <Link className="under-link" href="/location">
              VISIT DETAILS <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <a
              className="under-link"
              href={whatsappLink("Hello PITBULL Gym, I'd like directions to the gym.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={14} /> WHATSAPP THE TEAM
            </a>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="location__note"><Phone size={13} aria-hidden="true" /> Prefer to talk? Call {SITE.phones[0].display} and we will guide you in.</p>
          </Reveal>
        </div>

        <Reveal variant="clip" delay={0.08}>
          <MapEmbed className="location__map" />
        </Reveal>
      </div>
    </section>
  );
}
