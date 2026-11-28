'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { GalleryImage } from '@/lib/site-data';

type LightboxState = 'opening' | 'open' | 'closing';

export function Lightbox({
  images,
  index,
  onClose,
  onNext,
  onPrevious,
}: {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}) {
  const [state, setState] = useState<LightboxState>('opening');
  const closeRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);
  const image = images[index];

  const close = useCallback(() => {
    if (state === 'closing') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose();
      return;
    }
    setState('closing');
    closeTimer.current = window.setTimeout(onClose, 240);
  }, [onClose, state]);

  const actionsRef = useRef({ close, onNext, onPrevious });
  actionsRef.current = { close, onNext, onPrevious };

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const frame = requestAnimationFrame(() => setState('open'));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') actionsRef.current.close();
      if (event.key === 'ArrowRight') actionsRef.current.onNext();
      if (event.key === 'ArrowLeft') actionsRef.current.onPrevious();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, []);

  return (
    <div className="lightbox" data-state={state} role="dialog" aria-modal="true" aria-label="Image viewer">
      <button className="lightbox__backdrop" type="button" onClick={close} aria-label="Close image viewer" />
      <div className="lightbox__inner">
        <div className="lightbox__bar">
          <span>{String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
          <button ref={closeRef} type="button" onClick={close} aria-label="Close image viewer">
            <X size={22} />
          </button>
        </div>
        <div className="lightbox__image" key={image.src}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 900px) 100vw, 85vw"
            className="object-contain"
            priority
          />
        </div>
        <div className="lightbox__foot">
          <p>{image.alt}</p>
          <div className="lightbox__nav">
            <button type="button" onClick={onPrevious} aria-label="Previous image"><ArrowLeft size={19} /></button>
            <button type="button" onClick={onNext} aria-label="Next image"><ArrowRight size={19} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
