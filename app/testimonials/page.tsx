import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { Reveal } from '@/components/animation/Reveal';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { SITE } from '@/lib/constants';

export const metadata: Metadata = pageMetadata({
  title: 'Testimonials — PITBULL Fitness Club',
  description:
    'Sample member stories and clearly marked demonstration content from PITBULL Fitness Club in Utawala.',
  path: '/testimonials',
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="TESTIMONIALS"
        title={<>GOOD PEOPLE.<br /><em>REAL WORK.</em></>}
        copy="The stories below are clearly marked sample content for this presentation. They are ready to be replaced with approved member words."
        tone="light"
      >
        <Button href="/contact" variant="primary">SHARE YOUR STORY</Button>
      </PageHero>

      <TestimonialsSection />

      <section className="section section--dark testimonial-policy">
        <div className="container split">
          <Reveal className="split__copy">
            <span className="eyebrow">OUR APPROACH</span>
            <h2>HONEST WORDS.<br /><em>ONLY.</em></h2>
            <p>
              These sample stories exist to show how member voices will sit within the site. Replace them
              with approved quotes, names and dates when the club is ready to publish.
            </p>
            <p>
              No ratings, transformation figures or fabricated identities are presented as real member
              feedback.
            </p>
            <Button href={SITE.maps.search} variant="outline">READ PUBLIC REVIEWS</Button>
          </Reveal>
          <Reveal className="testimonial-policy__panel" delay={0.08}>
            <span className="eyebrow">FOR THE CLUB</span>
            <h3>HAVE A MEMBER STORY?</h3>
            <p>
              Send the quote, the member&apos;s preferred name and permission to publish. We will place it
              here with the right context and keep the editorial layout intact.
            </p>
            <Link className="under-link" href="/contact">
              SEND A STORY <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
