'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

type Variant = 'up' | 'left' | 'right' | 'fade' | 'clip';

export function Reveal({
  children,
  className = '',
  variant = 'up',
  delay = 0,
  distance = 32,
  stagger = false,
  start = 'top 88%',
  style,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  delay?: number;
  distance?: number;
  stagger?: boolean;
  start?: string;
  style?: React.CSSProperties;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        element.setAttribute('data-animated', '');
        element.querySelectorAll('[data-reveal-item]').forEach((item) => {
          item.setAttribute('data-animated', '');
        });
        return;
      }

      const targets: Element[] = stagger
        ? Array.from(element.querySelectorAll('[data-reveal-item]'))
        : [element];

      if (!targets.length) {
        element.setAttribute('data-animated', '');
        return;
      }

      const initial: gsap.TweenVars = { opacity: 0 };
      if (variant === 'clip') initial.clipPath = 'inset(0 0 100% 0)';
      else if (variant === 'left') initial.x = -distance;
      else if (variant === 'right') initial.x = distance;
      else if (variant === 'fade') initial.y = 0;
      else initial.y = distance;

      gsap.set(targets, initial);
      element.setAttribute('data-animated', '');

      gsap.to(targets, {
        opacity: 1,
        x: 0,
        y: 0,
        ...(variant === 'clip' ? { clipPath: 'inset(0 0 0% 0)' } : {}),
        duration: 0.9,
        ease: 'power3.out',
        delay,
        stagger: stagger ? 0.09 : 0,
        scrollTrigger: { trigger: element, start, toggleActions: 'play none none reverse' },
      });
    },
    { scope: ref, dependencies: [delay, distance, stagger, start, variant], revertOnUpdate: true },
  );

  return (
    <div
      ref={ref}
      id={id}
      className={className}
      style={style}
      data-reveal=""
      data-reveal-variant={variant}
      data-stagger={stagger ? '' : undefined}
    >
      {children}
    </div>
  );
}
