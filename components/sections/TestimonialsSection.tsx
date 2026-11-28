'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { storyFocuses, testimonials, type StoryFocus } from '@/lib/site-data';

const STORY_INTERVAL = 7000;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function TestimonialsSection() {
  const [focus, setFocus] = useState<StoryFocus>('All stories');
  const [active, setActive] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const [hidden, setHidden] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);

  const stories = useMemo(
    () => (focus === 'All stories' ? testimonials : testimonials.filter((story) => story.focus === focus)),
    [focus],
  );

  const featured = stories[active % stories.length];
  const supporting = stories.filter((_, index) => index !== active % stories.length).slice(0, 3);

  const next = useCallback(() => {
    setActive((current) => (current + 1) % Math.max(stories.length, 1));
  }, [stories.length]);

  const previous = useCallback(() => {
    setActive((current) => (current - 1 + Math.max(stories.length, 1)) % Math.max(stories.length, 1));
  }, [stories.length]);

  useEffect(() => setActive(0), [focus]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    onVisibility();
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (interacting || hidden || reducedMotion() || stories.length < 2) return;
    const timer = window.setInterval(next, STORY_INTERVAL);
    return () => window.clearInterval(timer);
  }, [hidden, interacting, next, stories.length]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || reducedMotion()) return;

      const media = section.querySelector('.story-feature__image img');
      const panels = section.querySelectorAll('.story-support');
      const heading = section.querySelector('.story-head__aside');

      if (media) {
        gsap.fromTo(
          media,
          { scale: 1.14 },
          {
            scale: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 82%', toggleActions: 'play none none reverse' },
          },
        );
      }

      if (heading) {
        gsap.fromTo(
          heading,
          { opacity: 0, x: -28 },
          {
            opacity: 1,
            x: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 84%', toggleActions: 'play none none reverse' },
          },
        );
      }

      if (panels.length) {
        gsap.fromTo(
          panels,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: section.querySelector('.story-support-grid'), start: 'top 88%', toggleActions: 'play none none reverse' },
          },
        );
      }
    },
    { scope: sectionRef, dependencies: [focus], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      const container = featuredRef.current;
      if (!container) return;
      const items = container.querySelectorAll('[data-story-item]');
      if (!items.length) return;
      if (reducedMotion()) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        items,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.07, ease: 'power3.out', overwrite: true },
      );
    },
    { scope: featuredRef, dependencies: [active, focus], revertOnUpdate: true },
  );

  const onBlur = (event: React.FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setInteracting(false);
  };

  return (
    <section
      className={`section section--light stories ${interacting || hidden ? 'is-paused' : ''}`}
      id="testimonials"
      aria-labelledby="testimonials-title"
      ref={sectionRef}
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={onBlur}
    >
      <div className="container">
        <div className="story-head" id="testimonials-title">
          <SectionHeading
            eyebrow="MEMBER STORIES"
            title={<>THE WORK<br /><em>SPEAKS.</em></>}
            copy="Editorial story panels for approved member words. The quotes and names shown here are clearly marked demonstration content."
          />
          <div className="story-head__aside">
            <span className="story-head__count">{String(stories.length).padStart(2, '0')} STORIES</span>
            <Link className="under-link" href="/testimonials">
              ALL STORIES <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="story-filters" role="group" aria-label="Filter member stories by training focus">
          {storyFocuses.map((item) => (
            <button
              key={item}
              type="button"
              className={focus === item ? 'is-active' : ''}
              aria-pressed={focus === item}
              onClick={() => setFocus(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="story-feature" ref={featuredRef}>
          <div className="story-feature__image">
            <Image
              key={featured.id}
              src={featured.image}
              alt="Training scene accompanying a sample member story"
              fill
              sizes="(max-width: 960px) 100vw, 52vw"
            />
            <span className="story-feature__index" aria-hidden="true">
              {String((active % stories.length) + 1).padStart(2, '0')}
            </span>
          </div>
          <div className="story-feature__copy">
            <span className="eyebrow" data-story-item>{featured.focus}</span>
            <blockquote data-story-item>
              <p>“{featured.quote}”</p>
            </blockquote>
            <div className="story-feature__meta" data-story-item>
              <strong>{featured.name}</strong>
              <span>{featured.context}</span>
            </div>
            <div className="story-feature__actions" data-story-item>
              <ButtonLink href="/contact">SHARE YOUR STORY</ButtonLink>
              <div className="story-feature__arrows">
                <button type="button" onClick={previous} aria-label="Previous story"><ChevronLeft size={18} /></button>
                <button type="button" onClick={next} aria-label="Next story"><ChevronRight size={18} /></button>
              </div>
            </div>
          </div>
        </div>

        <div className="story-support-grid">
          {supporting.map((story) => (
            <button
              key={story.id}
              type="button"
              className="story-support"
              onClick={() => setActive(stories.findIndex((item) => item.id === story.id))}
              aria-label={`Show story about ${story.focus.toLowerCase()}`}
            >
              <span className="story-support__focus">{story.focus}</span>
              <p>“{story.quote}”</p>
              <span className="story-support__meta">{story.name}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          ))}
        </div>

        <p className="stories__note">
          No ratings, invented identities or verified endorsements are presented as real member feedback.
        </p>
      </div>
    </section>
  );
}

function ButtonLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="btn btn--outline btn--story" href={href}>
      <span>{children}</span><ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}
