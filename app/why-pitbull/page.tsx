import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/animation/Reveal';
import { ParallaxImage } from '@/components/animation/ParallaxImage';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { imagery, pitbullValues } from '@/lib/site-data';

export const metadata: Metadata = pageMetadata({
  title: 'Why PITBULL Fitness Club',
  description:
    'A focused training environment, a community built on consistency and a convenient Utawala location. See why people choose PITBULL.',
  path: '/why-pitbull',
});

export default function WhyPitbullPage() {
  return (
    <>
      <PageHero
        eyebrow="WHY PITBULL"
        title={<>THE WORK<br /><em>COUNTS.</em></>}
        copy="A training club for people who care about showing up. Here is what defines the PITBULL experience."
        tone="charcoal"
      >
        <Button href="/membership" variant="primary">MAKE THE COMMITMENT</Button>
      </PageHero>

      <section className="section section--light why-page-intro">
        <div className="container split">
          <Reveal className="split__media" variant="clip">
            <ParallaxImage
              src={imagery.floorWide}
              alt="Training floor and equipment"
              sizes="(max-width: 1050px) 100vw, 50vw"
              amount={5}
            />
          </Reveal>
          <Reveal className="split__copy" delay={0.08}>
            <span className="eyebrow">THE TRAINING ENVIRONMENT</span>
            <h2>ROOM TO PUT<br /><em>IN THE WORK.</em></h2>
            <p>
              The space is there for one purpose: to let you focus on training. A floor to move on,
              equipment to use and an atmosphere that keeps the attention on the session.
            </p>
            <p>
              Come and see it for yourself. The best way to understand a gym is to stand on the floor.
            </p>
            <Button href="/location" variant="primary">PLAN A VISIT</Button>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark why-page-values">
        <div className="container">
          <Reveal>
            <span className="eyebrow">WHAT DEFINES US</span>
            <h2 className="section-heading__title">WHY PEOPLE<br /><em>CHOOSE US.</em></h2>
          </Reveal>
          <div className="why-page-values__grid">
            {pitbullValues.map((value, index) => (
              <Reveal className="why-page-value" key={value.title} delay={(index % 2) * 0.06}>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--charcoal">
        <div className="container why-page-story">
          <Reveal className="why-page-story__media" variant="clip">
            <Image src={imagery.strength} alt="Athlete training with purpose" fill sizes="(max-width: 900px) 100vw, 42vw" />
          </Reveal>
          <Reveal className="why-page-story__copy" delay={0.08}>
            <span className="eyebrow">YOUR STANDARD</span>
            <h2>YOUR STORY.<br /><em>YOUR WORK.</em></h2>
            <p>
              PITBULL is not about quick fixes. It is about giving people a place to train with intent,
              build consistency and measure progress on their own terms.
            </p>
            <p>
              The standard is simple: be honest about where you are, do the work and let the results
              follow.
            </p>
            <Link className="under-link" href="/testimonials">
              HEAR FROM THE FLOOR <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
