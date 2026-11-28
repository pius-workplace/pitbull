import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/animation/Reveal';
import { ParallaxImage } from '@/components/animation/ParallaxImage';
import { Button } from '@/components/ui/Button';
import { ScheduleTabs } from '@/components/ui/ScheduleTabs';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { ActivitiesSection } from '@/components/sections/ActivitiesSection';
import { imagery, programmes } from '@/lib/site-data';

export const metadata: Metadata = pageMetadata({
  title: 'Training at PITBULL',
  description:
    'Strength, conditioning, functional fitness and coaching in Utawala. Train with intention at PITBULL Fitness Club.',
  path: '/training',
});

const approaches = [
  {
    title: 'START WHERE YOU ARE',
    body: 'You do not need to be ready, experienced or fit before you begin. You need a decision to show up and a plan you can follow through on.',
  },
  {
    title: 'TRAIN WITH PURPOSE',
    body: 'Every session should have a reason. We focus on the work that moves you towards your goal instead of filling time for its own sake.',
  },
  {
    title: 'BUILD A ROUTINE',
    body: 'The best programme is the one you can repeat. Consistency turns individual sessions into real change.',
  },
];

export default function TrainingPage() {
  return (
    <>
      <PageHero
        eyebrow="TRAINING"
        title={<>TRAIN WITH<br /><em>INTENTION.</em></>}
        copy="Different goals need different approaches. Find a discipline, understand the method and start building your routine."
        image={imagery.strength}
        imageAlt="Athlete performing a strength training lift"
      >
        <Button href="/schedule" variant="primary">VIEW THE SCHEDULE</Button>
      </PageHero>

      <section className="section section--light">
        <div className="container split split--reverse">
          <Reveal className="split__media" variant="clip">
            <ParallaxImage
              src={imagery.conditioning}
              alt="Athlete working through a conditioning session"
              sizes="(max-width: 1050px) 100vw, 50vw"
              amount={5}
            />
          </Reveal>
          <Reveal className="split__copy" delay={0.08}>
            <span className="eyebrow">THE STARTING POINT</span>
            <h2>NO SHORTCUTS.<br /><em>JUST WORK.</em></h2>
            <p>
              Training enquiries cover strength, weight training, conditioning, functional work and
              coaching. Tell us where you are starting from and we will help you understand your options.
            </p>
            <p>
              The first step is not a perfect plan. It is a session you complete and a standard you decide
              to keep.
            </p>
            <Button href="/contact?topic=guidance" variant="primary">ASK ABOUT TRAINING</Button>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark training-approach">
        <div className="container">
          <Reveal>
            <span className="eyebrow">HOW WE APPROACH IT</span>
            <h2 className="section-heading__title">PURPOSE BEFORE<br /><em>INTENSITY.</em></h2>
          </Reveal>
          <div className="training-approach__grid">
            {approaches.map((approach, index) => (
              <Reveal className="training-approach__item" key={approach.title} delay={index * 0.07}>
                <h3>{approach.title}</h3>
                <p>{approach.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <Link className="under-link" href="/services">
              EXPLORE ALL SERVICES <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <ActivitiesSection tone="light" />

      <section className="section section--charcoal">
        <div className="container split">
          <Reveal className="split__copy">
            <span className="eyebrow">TRAINING TIMES</span>
            <h2>MAKE TIME<br /><em>FOR YOURSELF.</em></h2>
            <p>
              Select a day on the timetable to see the proposed sessions. Choose a category, open a
              session for detail and send an enquiry directly to the team.
            </p>
            <Button href="/schedule" variant="outline">VIEW FULL SCHEDULE</Button>
          </Reveal>
          <Reveal className="schedule-preview__panel" delay={0.08}>
            <ScheduleTabs compact />
          </Reveal>
        </div>
      </section>

      <section className="section section--light training-disciplines">
        <div className="container">
          <Reveal>
            <span className="eyebrow">DISCIPLINES</span>
            <h2 className="section-heading__title">SIX WAYS<br /><em>TO TRAIN.</em></h2>
          </Reveal>
          <div className="training-disciplines__list">
            {programmes.map((programme) => (
              <Reveal className="discipline-row" key={programme.id}>
                <h3>{programme.title}</h3>
                <p>{programme.summary}</p>
                <Link href={programme.href} aria-label={`Explore ${programme.title}`}>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
