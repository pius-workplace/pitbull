import { Reveal } from '@/components/animation/Reveal';
import { ParallaxImage } from '@/components/animation/ParallaxImage';
import { Button } from '@/components/ui/Button';
import { imagery, pitbullValues } from '@/lib/site-data';

export function WhyPitbullSection() {
  return (
    <section className="section section--light why" id="why-pitbull" aria-labelledby="why-title">
      <div className="container why__grid">
        <div className="why__intro">
          <Reveal>
            <span className="eyebrow">WHY PITBULL</span>
            <h2 id="why-title">A DIFFERENT<br />KIND OF <em>CLUB.</em></h2>
            <p>
              The reasons people keep coming back are simple: a place to focus, work that counts and
              people who take the process seriously.
            </p>
          </Reveal>

          <Reveal className="why__media" variant="clip" delay={0.08}>
            <ParallaxImage
              src={imagery.floorAtmosphere}
              alt="Athlete training on the gym floor"
              sizes="(max-width: 1050px) 100vw, 34vw"
              amount={5}
            />
          </Reveal>
        </div>

        <div className="why__right">
          <Reveal className="why__values" stagger>
            {pitbullValues.map((value) => (
              <div className="value-row" key={value.title} data-reveal-item>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <Button href="/why-pitbull" variant="primary" className="why__button">DISCOVER WHY PITBULL</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
