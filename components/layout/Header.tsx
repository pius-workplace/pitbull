'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { mobileNavigation, primaryNavigation } from '@/lib/navigation';
import { SITE } from '@/lib/constants';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const overHero = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.fromTo(
        headerRef.current,
        { y: -22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, delay: 0.12, ease: 'power3.out' },
      );
    },
    { scope: headerRef },
  );

  useGSAP(
    () => {
      const menu = menuRef.current;
      if (!menu || !open || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.fromTo(
        menu.querySelectorAll('[data-menu-item]'),
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.045, ease: 'power3.out', delay: 0.12 },
      );
    },
    { scope: menuRef, dependencies: [open], revertOnUpdate: true },
  );

  const solid = scrolled || !overHero || open;

  return (
    <>
      <header
        ref={headerRef}
        className={`site-header ${solid ? 'site-header--solid' : 'site-header--transparent'}`}
      >
        <Link href="/" className="brand" aria-label="PITBULL Fitness Club home">
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__type">
            <span className="brand__name">PITBULL<span className="brand__dot">.</span></span>
            <span className="brand__descriptor">FITNESS CLUB</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {primaryNavigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? 'is-active' : ''}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link href="/membership" className="header-cta">
          JOIN PITBULL <ArrowUpRight size={14} aria-hidden="true" />
        </Link>

        <button
          type="button"
          className={`menu-toggle ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
        >
          <span /><span />
        </button>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile navigation">
          {mobileNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-menu-item
              tabIndex={open ? 0 : -1}
              aria-current={pathname === item.href ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__foot" data-menu-item>
          <Link href="/membership" className="btn btn--primary" tabIndex={open ? 0 : -1}>
            <span>MAKE THE COMMITMENT</span><ArrowUpRight size={16} />
          </Link>
          <a href={SITE.phones[0].href} tabIndex={open ? 0 : -1}>
            <Phone size={15} /> {SITE.phones[0].display}
          </a>
          <span>{SITE.location.toUpperCase()}</span>
        </div>
      </div>
    </>
  );
}
