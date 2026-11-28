import { Button } from '@/components/ui/Button';
import { ParallaxImage } from '@/components/animation/ParallaxImage';
import { Reveal } from '@/components/animation/Reveal';
import { imagery } from '@/lib/site-data';

export function ManifestoSection() {
  return (
    <section className="manifesto" aria-label="The PITBULL standard">
      <div className="manifesto__media">
        <ParallaxImage
          src={imagery.discipline}
          alt="Athlete training with intensity"
          sizes="100vw"
          amount={6}
          zoom={0.06}
        />
      </div>
      <div className="manifesto__shade" aria-hidden="true" />
      <div className="container manifesto__inner">
        <Reveal>
          <span className="eyebrow">THE PITBULL STANDARD</span>
          <h2 className="manifesto__title">
            YOU DON&apos;T<br />HAVE TO BE<br /><em>READY.</em><br />JUST BEGIN.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <Button href="/membership" variant="light">TAKE THE FIRST STEP</Button>
        </Reveal>
      </div>
    </section>
  );
}
