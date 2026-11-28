import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/animation/Reveal';
import { ParallaxImage } from '@/components/animation/ParallaxImage';
import { imagery } from '@/lib/site-data';

export function BrandStatement() {
  return (
    <section className="section section--light statement" aria-labelledby="statement-title">
      <div className="container statement__grid">
        <Reveal className="statement__aside">
          <span className="eyebrow">THE PITBULL STANDARD</span>
          <span className="statement__rule" aria-hidden="true" />
        </Reveal>

        <div className="statement__body">
          <Reveal>
            <h2 className="statement__title" id="statement-title">
              NO SHORTCUTS.<br />JUST <em>WORK.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.07}>
            <p className="statement__lead">
              This is more than a workout. It is the promise you make to yourself every time you walk through the doors.
            </p>
          </Reveal>

          <div className="statement__lower">
            <Reveal delay={0.1}>
              <p className="body-copy">
                At PITBULL, progress is built one session at a time. Whether you are taking your first step into
                fitness or pushing beyond your personal best, the work you put in is what changes the outcome.
              </p>
              <Link className="under-link statement__link" href="/about">
                OUR APPROACH <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal variant="clip" delay={0.06}>
              <div className="statement__image">
                <ParallaxImage
                  src={imagery.intro}
                  alt="Training floor captured in dramatic light"
                  sizes="(max-width: 760px) 90vw, 38vw"
                  amount={5}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
