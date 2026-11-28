import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/animation/Reveal';
import { ParallaxImage } from '@/components/animation/ParallaxImage';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { ActivitiesSection } from '@/components/sections/ActivitiesSection';
import { Button } from '@/components/ui/Button';
import { imagery, programmes } from '@/lib/site-data';

export const metadata: Metadata = pageMetadata({
  title: 'Training Services at PITBULL',
  description:
    'Strength, weight training, conditioning, personal coaching, functional fitness and group sessions at PITBULL Fitness Club, Utawala.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="SERVICES"
        title={<>TRAIN WITH<br /><em>INTENTION.</em></>}
        copy="Six disciplines, one standard: purposeful work that makes you better than you were before. Explore what fits your goal."
        tone="light"
      >
        <Button href="/membership" variant="primary">JOIN PITBULL</Button>
      </PageHero>

      <section className="section section--dark service-detail">
        <div className="container">
          <Reveal className="service-detail__intro">
            <span className="eyebrow">WHAT WE DO</span>
            <p>
              Every session at PITBULL has a reason. Pick a discipline, ask questions and build a
              routine that you can keep.
            </p>
          </Reveal>

          <div className="service-detail__list">
            {programmes.map((programme, index) => (
              <Reveal
                className={`service-detail__row ${index % 2 ? 'service-detail__row--reverse' : ''}`}
                key={programme.id}
                id={programme.id}
                delay={(index % 2) * 0.06}
              >
                <div className="service-detail__media">
                  <Image src={programme.image} alt={programme.alt} fill sizes="(max-width: 900px) 100vw, 44vw" />
                </div>
                <div className="service-detail__copy">
                  <span className="eyebrow">{programme.kicker}</span>
                  <h2>{programme.title}</h2>
                  <p className="service-detail__detail">{programme.detail}</p>
                  <ul className="service-detail__bullets">
                    {programme.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                  <Link className="under-link" href={programme.href}>
                    READ MORE ABOUT {programme.title} <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ActivitiesSection tone="charcoal" withHeading={false} />

      <section className="section section--light">
        <div className="container split">
          <Reveal className="split__media" variant="clip">
            <ParallaxImage
              src={imagery.rack}
              alt="Free weights arranged on a rack"
              sizes="(max-width: 1050px) 100vw, 50vw"
              amount={5}
            />
          </Reveal>
          <Reveal className="split__copy" delay={0.08}>
            <span className="eyebrow">NOT SURE WHERE TO START?</span>
            <h2>ASK FIRST.<br /><em>THEN BEGIN.</em></h2>
            <p>
              Tell us what you want to achieve and what has stopped you so far. The team can explain the
              options that make sense for your situation and help you take the first step.
            </p>
            <Button href="/contact?topic=guidance" variant="primary">TALK TO THE TEAM</Button>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
