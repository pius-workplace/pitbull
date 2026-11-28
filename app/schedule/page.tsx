import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/animation/Reveal';
import { ScheduleTabs } from '@/components/ui/ScheduleTabs';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { imagery } from '@/lib/site-data';
import { whatsappLink } from '@/lib/constants';

export const metadata: Metadata = pageMetadata({
  title: 'Weekly Training Schedule',
  description:
    'Proposed weekly gym timetable at PITBULL Fitness Club, Utawala: strength, conditioning, functional and group sessions.',
  path: '/schedule',
});

export default function SchedulePage() {
  return (
    <>
      <PageHero
        eyebrow="SCHEDULE"
        title={<>MAKE TIME<br /><em>FOR YOURSELF.</em></>}
        copy="A week built around real training. Select a day, filter by discipline and open a session for details."
        image={imagery.studio}
        imageAlt="Athlete training during a coached session"
      />

      <section className="section section--light schedule-page">
        <div className="container">
          <Reveal className="schedule-page__intro">
            <span className="eyebrow">WEEKLY TIMETABLE</span>
            <h2 className="section-heading__title">FIND YOUR<br /><em>SESSION.</em></h2>
            <p>Monday to Sunday. Morning, afternoon and evening training, with editable sample coaches and times.</p>
          </Reveal>
          <Reveal className="schedule-page__panel" delay={0.08}>
            <ScheduleTabs />
          </Reveal>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container split">
          <Reveal className="split__copy">
            <span className="eyebrow">BUILT FOR THE WEEK</span>
            <h2>A TIMETABLE YOU<br /><em>CAN USE.</em></h2>
            <p>
              The schedule is driven by structured session data, so times, categories, coaches and
              descriptions can be updated without redesigning the page. Open any session to see the detail
              and enquire directly.
            </p>
            <div className="schedule-page__actions">
              <Button href="/contact" variant="primary">ASK ABOUT A SESSION</Button>
              <Button
                href={whatsappLink("Hello PITBULL Gym, I'd like to book a session from this week's schedule.")}
                variant="outline"
              >
                WHATSAPP THE TEAM
              </Button>
            </div>
          </Reveal>
          <Reveal className="schedule-page__note" delay={0.08}>
            <span className="eyebrow">BEFORE YOU COME</span>
            <h3>CHECK THE DETAIL.</h3>
            <p>
              This is a proposed timetable for the presentation. Confirm the session time and coach with
              the team before your visit so you arrive ready.
            </p>
            <Link className="under-link" href="/membership">
              EXPLORE MEMBERSHIP <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
