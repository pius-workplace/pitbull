import { Reveal } from '@/components/animation/Reveal';

export function SectionHeading({
  eyebrow,
  title,
  copy,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  copy?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading ${light ? 'section-heading--light' : ''}`}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="section-heading__title">{title}</h2>
      </Reveal>
      {copy && (
        <Reveal delay={0.12}>
          <p className="section-heading__copy">{copy}</p>
        </Reveal>
      )}
    </div>
  );
}
