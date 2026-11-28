import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { footerExplore, footerTrain } from '@/lib/navigation';
import { SITE, whatsappLink } from '@/lib/constants';
import { Reveal } from '@/components/animation/Reveal';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { SocialIcon } from '@/components/ui/SocialIcon';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" id="footer">
      <div className="container site-footer__top">
        <Reveal className="site-footer__identity">
          <Link href="/" className="footer-logo" aria-label="PITBULL Fitness Club home">
            PITBULL<span className="footer-logo__dot">.</span>
          </Link>
          <p className="site-footer__statement">BUILT THROUGH<br />DISCIPLINE.</p>
          <span className="site-footer__intro">
            A place to challenge yourself, build discipline and become stronger every day.
          </span>
        </Reveal>

        <Reveal className="site-footer__cta" delay={0.1}>
          <span className="eyebrow">YOUR NEXT MOVE</span>
          <h2>MAKE THE<br />COMMITMENT.</h2>
          <Link href="/membership" className="footer-cta-btn">
            <span>JOIN PITBULL</span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>

      <div className="container site-footer__middle">
        <Reveal className="footer-column" stagger>
          <span className="footer-column__title">EXPLORE</span>
          <div data-reveal-item>
            {footerExplore.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </div>
        </Reveal>

        <Reveal className="footer-column" stagger delay={0.05}>
          <span className="footer-column__title">TRAIN</span>
          <div data-reveal-item>
            {footerTrain.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </div>
        </Reveal>

        <Reveal className="footer-column footer-column--contact" stagger delay={0.1}>
          <span className="footer-column__title">CONTACT</span>
          <div data-reveal-item className="footer-contact-list">
            {SITE.phones.map((phone) => (
              <a key={phone.href} href={phone.href}>
                <Phone size={14} aria-hidden="true" /> {phone.display}
              </a>
            ))}
            <a href={whatsappLink("Hello PITBULL Gym, I'd like to know more.")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={14} /> <span>WhatsApp {SITE.whatsapp.display}</span>
            </a>
            <a href={`mailto:${SITE.email}`}>
              <Mail size={14} aria-hidden="true" /> <span>{SITE.email}</span>
            </a>
          </div>
        </Reveal>

        <Reveal className="footer-column" stagger delay={0.15}>
          <span className="footer-column__title">FIND US</span>
          <div data-reveal-item>
            <a className="footer-address" href={SITE.maps.directions} target="_blank" rel="noopener noreferrer">
              <MapPin size={15} aria-hidden="true" /> {SITE.plusCode}, {SITE.location}
            </a>
            <div className="footer-hours">
              {SITE.hours.map((hours) => (
                <span key={hours.days}><b>{hours.days}</b> {hours.time}</span>
              ))}
            </div>
            <div className="footer-socials">
              {SITE.socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`${social.label} search`}>
                  <SocialIcon label={social.label} size={13} /> <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="container site-footer__bottom">
        <span>© {year} {SITE.fullName}. ALL RIGHTS RESERVED.</span>
        <Link href="/privacy">Privacy policy</Link>
        <span>{SITE.location.toUpperCase()}</span>
      </div>
    </footer>
  );
}
