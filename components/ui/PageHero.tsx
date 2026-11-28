import { Reveal } from '@/components/animation/Reveal';
import { ParallaxImage } from '@/components/animation/ParallaxImage';

export function PageHero({
  eyebrow,
  title,
  copy,
  image,
  imageAlt,
  tone = 'dark',
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  copy: string;
  image?: string;
  imageAlt?: string;
  tone?: 'dark' | 'charcoal' | 'light';
  children?: React.ReactNode;
}) {
  return (
    <section className={`page-hero page-hero--${tone}`} aria-labelledby="page-hero-title">
      {image && (
        <div className="page-hero__media">
          <ParallaxImage src={image} alt={imageAlt || ''} sizes="100vw" amount={5} priority />
        </div>
      )}
      <div className="container page-hero__inner">
        <Reveal>
          <span className="page-hero__eyebrow"><i aria-hidden="true" />{eyebrow}</span>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="page-hero__title" id="page-hero-title">{title}</h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="page-hero__copy">{copy}</p>
        </Reveal>
        {children && (
          <Reveal delay={0.18}>
            <div className="page-hero__actions">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
