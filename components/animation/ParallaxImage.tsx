'use client';

import { useRef } from 'react';
import Image, { type ImageProps } from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

type ParallaxImageProps = Omit<ImageProps, 'fill'> & {
  frameClassName?: string;
  imageClassName?: string;
  amount?: number;
  zoom?: number;
};

export function ParallaxImage({
  frameClassName = '',
  imageClassName = '',
  amount = 5,
  zoom = 0.04,
  className,
  ...props
}: ParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const frame = frameRef.current;
      const image = frame?.querySelector('img');
      if (!frame || !image) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.fromTo(
        image,
        { yPercent: -amount, scale: 1 + zoom },
        {
          yPercent: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );
    },
    { scope: frameRef, dependencies: [amount, zoom], revertOnUpdate: true },
  );

  return (
    <div ref={frameRef} className={`parallax-frame ${frameClassName}`}>
      <Image {...props} alt={props.alt ?? ''} fill className={`parallax-image ${imageClassName || ''} ${className || ''}`} />
    </div>
  );
}
