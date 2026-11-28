import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Quote } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/animation/Reveal';
import { Button } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { whatsappLink } from '@/lib/constants';
import { coaches, imagery } from '@/lib/site-data';

export const metadata: Metadata = pageMetadata({
  title: 'Coaches — PITBULL Fitness Club',
  description:
    'Sample coach profiles showing specialisations, experience fields and training philosophy at PITBULL Fitness Club.',
  path: '/coaches',
  image: imagery.personal,
});

export default function CoachesPage() {
  return (
    <>
      <PageHero
        eyebrow="COACHES"
        title={<>GUIDANCE.<br /><em>ON PURPOSE.</em></>}
        copy="Meet the sample coach profiles used to show how personal guidance sits alongside the work on the floor. Names, roles and experience fields are editable demonstration content."
        image={imagery.personal}
        imageAlt="Coach supporting an athlete during a training session"
        tone="dark"
      >
        <Button href="/services/personal-training" variant="primary">EXPLORE PERSONAL TRAINING</Button>
        <Button
          href={whatsappLink("Hello PITBULL Gym, I'd like to ask about personal coaching.")}
          variant="outline"
          icon={<WhatsAppIcon size={16} />}
        >
          ASK ABOUT COACHING
        </Button>
      </PageHero>

      <section className="section section--light coaches-page">
        <div className="container">
          <div className="coaches-page__head">
            <Reveal>
              <span className="eyebrow">THE PEOPLE BEHIND THE WORK</span>
              <h2>COACHED WITH<br /><em>ATTENTION.</em></h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p>
                Good coaching is clear, practical and built around the person in front of you. These profiles
                show the structure we will use for approved club profiles.
              </p>
              <p className="coaches-page__disclaimer">
                Sample names, portraits, specialisations and experience fields only. No verified credentials
                or endorsements are claimed here.
              </p>
            </Reveal>
          </div>

          <div className="coach-grid">
            {coaches.map((coach, index) => (
              <Reveal
                className={`coach-card ${index === 0 ? 'coach-card--featured' : ''}`}
                key={coach.id}
                delay={(index % 3) * 0.06}
                variant={index % 2 === 0 ? 'up' : 'left'}
              >
                <Reveal className="coach-card__media" variant="clip">
                  <Image
                    src={coach.image}
                    alt={coach.alt}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                  <span className="coach-card__number">{String(index + 1).padStart(2, '0')}</span>
                </Reveal>
                <div className="coach-card__body">
                  <span className="eyebrow">{coach.role}</span>
                  <h3>{coach.name}</h3>
                  <p>{coach.bio}</p>
                  <div className="coach-card__specializations">
                    {coach.specializations.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <div className="coach-card__meta">
                    <span>EXPERIENCE</span>
                    <strong>{coach.experience}</strong>
                  </div>
                  <blockquote>
                    <Quote size={16} aria-hidden="true" />
                    <p>{coach.philosophy}</p>
                  </blockquote>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--charcoal coach-philosophy">
        <div className="container split">
          <Reveal className="split__copy">
            <span className="eyebrow">THE APPROACH</span>
            <h2>TEACH. SUPPORT.<br /><em>PROGRESS.</em></h2>
            <p>
              Personal coaching starts with a conversation about where you are and what you want to do more
              confidently. The session then has a clear purpose and a measurable next step.
            </p>
            <Button href="/services/personal-training" variant="primary">SEE PERSONAL TRAINING</Button>
          </Reveal>
          <Reveal className="coach-philosophy__panel" delay={0.08} stagger>
            <div className="coach-philosophy__step" data-reveal-item>
              <span>01</span>
              <div><strong>START WHERE YOU ARE</strong><p>Current level, goals and comfort all shape the first session.</p></div>
            </div>
            <div className="coach-philosophy__step" data-reveal-item>
              <span>02</span>
              <div><strong>MAKE THE TECHNIQUE CLEAR</strong><p>Understand the movement before adding intensity or load.</p></div>
            </div>
            <div className="coach-philosophy__step" data-reveal-item>
              <span>03</span>
              <div><strong>BUILD INDEPENDENCE</strong><p>Leave each session with something you can carry into the next one.</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--dark coaches-page__cta">
        <div className="container coaches-page__cta-inner">
          <Reveal>
            <span className="eyebrow">READY FOR GUIDANCE?</span>
            <h2>LET&apos;S TALK ABOUT<br /><em>YOUR TRAINING.</em></h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              Ask about one-to-one sessions, small-group coaching or the right starting point for your level.
            </p>
            <div className="coaches-page__cta-actions">
              <Button
                href={whatsappLink("Hello PITBULL Gym, I'd like to ask about personal coaching.")}
                variant="primary"
                icon={<WhatsAppIcon size={16} />}
              >
                CHAT ON WHATSAPP
              </Button>
              <Link className="under-link" href="/schedule">
                VIEW THE SCHEDULE <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
