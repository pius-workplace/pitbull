import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/animation/Reveal';
import { facilityHighlights, imagery } from '@/lib/site-data';

export function FacilitiesSection() {
  return (
    <section className="section section--charcoal facilities" id="space" aria-labelledby="facilities-title">
      <div className="container">
        <div className="facilities__head">
          <Reveal>
            <span className="eyebrow">THE FACILITY</span>
            <h2 id="facilities-title">ROOM TO PUT<br />IN THE <em>WORK.</em></h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="body-copy">
              An open floor, the right tools and an atmosphere that keeps your attention on the session
              in front of you.
            </p>
          </Reveal>
        </div>

        <Reveal className="facilities__hero" variant="clip">
          <Image src={imagery.floorWide} alt="Open training floor with equipment" fill sizes="100vw" />
        </Reveal>

        <div className="facilities__lower">
          <Reveal className="facilities__list" stagger>
            {facilityHighlights.map((item) => (
              <div className="facility-line" key={item.title} data-reveal-item>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            ))}
            <Link className="under-link facility-line__link" href="/gallery" data-reveal-item>
              SEE THE GALLERY <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="facilities__tiles">
            <Reveal className="facility-tile facility-tile--tall" variant="clip">
              <Image src={imagery.facilityEquipment} alt="Indoor training floor with weight machines and workout equipment" fill sizes="(max-width: 760px) 50vw, 24vw" />
            </Reveal>
            <Reveal className="facility-tile facility-tile--wide" variant="clip" delay={0.08}>
              <Image src={imagery.gymDark} alt="Interior of the training space" fill sizes="(max-width: 760px) 50vw, 34vw" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
