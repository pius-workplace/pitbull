import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/animation/Reveal';
import { ScheduleTabs } from '@/components/ui/ScheduleTabs';

export function SchedulePreview() {
  return (
    <section className="section section--charcoal schedule-preview" id="schedule" aria-labelledby="schedule-preview-title">
      <div className="container schedule-preview__grid">
        <Reveal className="schedule-preview__intro">
          <span className="eyebrow">WEEKLY TIMETABLE</span>
          <h2 id="schedule-preview-title">MAKE TIME<br />FOR <em>YOURSELF.</em></h2>
          <p>
            Strength, conditioning, functional work and coaching across the week. Pick a day, choose a
            category and find a session that fits.
          </p>
          <Link className="btn btn--primary" href="/schedule">
            <span>VIEW FULL SCHEDULE</span><ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal className="schedule-preview__panel" delay={0.1}>
          <ScheduleTabs compact />
        </Reveal>
      </div>
    </section>
  );
}
