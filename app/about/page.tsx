import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { ParallaxImage } from '@/components/animation/ParallaxImage';
import { Reveal } from '@/components/animation/Reveal';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Button } from '@/components/ui/Button';
import { imagery } from '@/lib/site-data';

export const metadata: Metadata = pageMetadata({
  title: 'About PITBULL Fitness Club',
  description:
    'Built different. The PITBULL philosophy of discipline, consistency and honest work in Utawala, Nairobi.',
  path: '/about',
});

const principles = [
  {
    title: 'DISCIPLINE OVER EXCUSES',
    body: 'Motivation comes and goes. The decision to show up is what carries a training routine through the ordinary days.',
  },
  {
    title: 'STRENGTH IS EARNED',
    body: 'There is no substitute for the work. Every session is a chance to get a little stronger than you were before.',
  },
  {
    title: 'PROGRESS IS PERSONAL',
    body: 'Your benchmark is your own. We focus on consistency, improvement and the standard you set for yourself.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT PITBULL"
        title={<>BUILT<br /><em>DIFFERENT.</em></>}
        copy="PITBULL Fitness Club is a training space in Utawala for people who want to put in the work and see what they are capable of."
        image={imagery.discipline}
        imageAlt="Athlete training with intensity"
      />

      <section className="section section--light">
        <div className="container split split--reverse">
          <Reveal className="split__media" variant="clip">
            <ParallaxImage
              src={imagery.intro}
              alt="Training floor in dramatic light"
              sizes="(max-width: 1050px) 100vw, 50vw"
              amount={5}
            />
          </Reveal>
          <Reveal className="split__copy" delay={0.08}>
            <span className="eyebrow">WHO WE ARE</span>
            <h2>WHO WE ARE.<br /><em>WHAT WE BELIEVE.</em></h2>
            <p>
              We are a fitness club built around a simple idea: show up, put in the work and keep going.
              No shortcuts, no noise and no promises that training can deliver on its own. The progress
              is earned in the sessions you actually complete.
            </p>
            <p>
              Whether you are starting from zero or returning to training after a break, PITBULL is a
              place to focus on your own standard and build from there.
            </p>
            <Button href="/contact" variant="primary">PLAN A VISIT</Button>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark about-principles">
        <div className="container">
          <Reveal>
            <span className="eyebrow">THE PHILOSOPHY</span>
            <h2 className="section-heading__title">DISCIPLINE OVER<br /><em>EXCUSES.</em></h2>
          </Reveal>
          <div className="about-principles__list">
            {principles.map((principle, index) => (
              <Reveal className={`about-principle about-principle--${index}`} key={principle.title} delay={index * 0.06}>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--charcoal">
        <div className="container about-expect">
          <Reveal className="about-expect__media" variant="clip">
            <Image src={imagery.athlete} alt="Athlete working towards a training goal" fill sizes="(max-width: 900px) 100vw, 46vw" />
          </Reveal>
          <Reveal className="about-expect__copy" delay={0.08}>
            <span className="eyebrow">WHAT TO EXPECT</span>
            <h2>A PLACE TO<br /><em>GET TO WORK.</em></h2>
            <p>
              Expect a training environment where the focus stays on the work in front of you. The team
              can answer questions about membership, training options, opening hours and visiting the gym.
            </p>
            <p>
              Come once and you will understand the standard: train with intention, respect the process
              and keep showing up.
            </p>
            <Link className="under-link" href="/why-pitbull">
              WHY PITBULL <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
