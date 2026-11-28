import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/animation/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { programmes } from '@/lib/site-data';

export function TrainingSection() {
  return (
    <section className="section section--dark training" id="training" aria-labelledby="training-title">
      <div className="container">
        <div className="training__head" id="training-title">
          <SectionHeading
            eyebrow="TRAINING PROGRAMMES"
            title={<>TRAIN WITH<br /><em>INTENTION.</em></>}
            copy="Six ways to put in the work. Choose the focus that fits where you are today, then build from there."
          />
          <Link className="under-link" href="/services">
            ALL SERVICES <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="training__grid">
          {programmes.map((programme, index) => (
            <Reveal
              key={programme.id}
              className={`programme programme--${programme.id}`}
              delay={(index % 3) * 0.06}
              variant={index % 2 === 0 ? 'up' : 'left'}
            >
              <Link href={programme.href} className="programme__link">
                <span className="programme__media">
                  <Image src={programme.image} alt={programme.alt} fill sizes="(max-width: 760px) 100vw, 45vw" />
                </span>
                <span className="programme__content">
                  <span className="eyebrow">{programme.kicker}</span>
                  <span className="programme__title">{programme.title}</span>
                  <span className="programme__summary">{programme.summary}</span>
                  <span className="programme__cta">
                    EXPLORE <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
