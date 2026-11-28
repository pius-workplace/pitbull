'use client';

import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.fromTo(
        element,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform' },
      );
    },
    { scope: ref, dependencies: [pathname], revertOnUpdate: true },
  );

  return <div ref={ref}>{children}</div>;
}
