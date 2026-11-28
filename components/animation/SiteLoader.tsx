'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SITE } from '@/lib/constants';

const SESSION_KEY = 'pitbull-intro-seen';
const HOLD_MS = 320;

/** Short branded first-visit intro. It never blocks reduced-motion visitors. */
export function SiteLoader() {
  const [visible, setVisible] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.sessionStorage.getItem(SESSION_KEY) === '1') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.sessionStorage.setItem(SESSION_KEY, '1');
      return;
    }
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.sessionStorage.setItem(SESSION_KEY, '1');
      document.body.style.overflow = previousOverflow;
      setVisible(false);
    };

    const loader = loaderRef.current;
    const timeline = gsap.timeline({ onComplete: finish });
    timeline
      .fromTo(
        loader?.querySelector('.site-loader__mark') ?? [],
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.42, ease: 'power3.out' },
      )
      .fromTo(
        loader?.querySelector('.site-loader__bar span') ?? [],
        { scaleX: 0 },
        { scaleX: 1, duration: 0.62, ease: 'power2.inOut' },
        0.08,
      )
      .to(loader, { opacity: 0, duration: 0.4, ease: 'power2.inOut' }, `>${(HOLD_MS / 1000).toFixed(2)}`);

    return () => {
      timeline.kill();
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="site-loader" ref={loaderRef} aria-hidden="true">
      <div className="site-loader__inner">
        <span className="site-loader__mark">P<span>.</span></span>
        <span className="site-loader__name">{SITE.fullName}</span>
        <span className="site-loader__bar"><span /></span>
      </div>
    </div>
  );
}
