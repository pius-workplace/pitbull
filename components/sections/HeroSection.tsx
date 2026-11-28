'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Button } from '@/components/ui/Button';
import { SITE } from '@/lib/constants';
import { heroSlides } from '@/lib/site-data';

const AUTOPLAY_MS = 6000;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function HeroSection() {
  const [active, setActive] = useState(0);
  const [interacting, setInteracting] = useState(false);
  const [hidden, setHidden] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const kickerRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);

  const slideCount = heroSlides.length;
  const paused = interacting || hidden;
  const slide = heroSlides[active];

  const goTo = useCallback((index: number) => {
    setActive(((index % slideCount) + slideCount) % slideCount);
  }, [slideCount]);

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const previous = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    if (paused || reducedMotion()) return;
    const timer = window.setInterval(() => goTo(active + 1), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [active, goTo, paused]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    onVisibility();
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      if (reducedMotion()) {
        section.setAttribute('data-animated', '');
        return;
      }

      const lines = lineRefs.current.filter(Boolean);
      const fading = [kickerRef.current, copyRef.current, actionsRef.current, footRef.current].filter(Boolean);

      gsap.set(fading, { opacity: 0, y: 18 });
      if (lines.length) gsap.set(lines, { yPercent: 115 });
      if (imageFrameRef.current) {
        gsap.set(imageFrameRef.current, { scale: 1.12, clipPath: 'inset(0 0 100% 0)' });
      }
      section.setAttribute('data-animated', '');

      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (imageFrameRef.current) {
        timeline.to(
          imageFrameRef.current,
          { scale: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'power4.inOut' },
        );
      }
      if (kickerRef.current) timeline.to(kickerRef.current, { opacity: 1, y: 0, duration: 0.7 }, '-=0.9');
      if (lines.length) {
        timeline.to(lines, { yPercent: 0, duration: 1, stagger: 0.11, ease: 'power4.out' }, '-=0.55');
      }
      if (copyRef.current) timeline.to(copyRef.current, { opacity: 1, y: 0, duration: 0.75 }, '-=0.5');
      if (actionsRef.current) timeline.to(actionsRef.current, { opacity: 1, y: 0, duration: 0.7 }, '-=0.5');
      if (footRef.current) timeline.to(footRef.current, { opacity: 1, y: 0, duration: 0.7 }, '-=0.42');

      if (mediaRef.current) {
        gsap.to(mediaRef.current, {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef },
  );

  useGSAP(
    () => {
      const caption = captionRef.current;
      if (!caption) return;
      const items = caption.querySelectorAll('[data-caption-item]');
      if (!items.length) return;
      if (reducedMotion()) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        items,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          overwrite: true,
        },
      );
    },
    { scope: captionRef, dependencies: [active], revertOnUpdate: true },
  );

  const onTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStart.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStart.current === null) return;
    const distance = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current;
    touchStart.current = null;
    if (Math.abs(distance) < 48) return;
    if (distance < 0) next();
    else previous();
  };

  const onBlur = (event: React.FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setInteracting(false);
  };

  return (
    <section
      className={`hero ${paused ? 'is-paused' : ''}`}
      ref={sectionRef}
      aria-labelledby="hero-title"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={onBlur}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="hero__media" ref={mediaRef}>
        <div className="hero__image" ref={imageFrameRef}>
          <div className="hero__slides">
            {heroSlides.map((item, index) => (
              <div
                key={item.id}
                className={`hero__slide ${index === active ? 'is-active' : ''}`}
                aria-hidden={index !== active}
              >
                <Image
                  src={item.image}
                  alt={index === active ? item.alt : ''}
                  fill
                  priority={index === active || index === (active + 1) % slideCount}
                  sizes="100vw"
                  className="hero__image-inner"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="hero__shade" aria-hidden="true" />
      </div>

      <div className="container hero__inner">
        <div className="hero__kicker" ref={kickerRef}>
          <span>{SITE.fullName}</span>
          <span className="hero__kicker-location">{SITE.location.toUpperCase()}</span>
        </div>

        <h1 className="hero__headline" id="hero-title">
          <span className="hero__line">
            <span className="hero__line-inner" ref={(node) => { lineRefs.current[0] = node; }}>BUILT</span>
          </span>
          <span className="hero__line">
            <span className="hero__line-inner" ref={(node) => { lineRefs.current[1] = node; }}>DIFFERENT.</span>
          </span>
        </h1>

        <div className="hero__caption" ref={captionRef}>
          <span className="hero__focus" data-caption-item>{slide.focus}</span>
          <p className="hero__sub" data-caption-item>{slide.caption}</p>
          <Link className="hero__slide-link" href={slide.href} data-caption-item>
            <span>{slide.ctaLabel}</span><ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <p className="hero__copy" ref={copyRef}>
          A place to challenge yourself, build discipline and become stronger every day.
        </p>

        <div className="hero__actions" ref={actionsRef}>
          <Button href="/about" variant="primary">EXPLORE THE CLUB</Button>
          <Button href="/membership" variant="outline">JOIN PITBULL</Button>
        </div>

        <div className="hero__bottom">
          <div className="hero__foot" ref={footRef}>
            <span>NO SHORTCUTS. JUST WORK.</span>
            <span>BUILT THROUGH DISCIPLINE.</span>
          </div>

          <div className="hero__carousel-controls" aria-label="Hero slideshow controls">
            <div className="hero__indicators" role="group" aria-label="Choose a slide">
              {heroSlides.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`hero__indicator ${index === active ? 'is-active' : ''}`}
                  aria-label={`Show slide ${index + 1}: ${item.focus}`}
                  aria-current={index === active ? 'true' : undefined}
                  onClick={() => goTo(index)}
                >
                  <span className="hero__indicator-track" aria-hidden="true" />
                </button>
              ))}
            </div>
            <div className="hero__arrows">
              <button type="button" onClick={previous} aria-label="Previous slide"><ChevronLeft size={19} /></button>
              <button type="button" onClick={next} aria-label="Next slide"><ChevronRight size={19} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
