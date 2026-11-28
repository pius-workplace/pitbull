import { Reveal } from '@/components/animation/Reveal';
import { Button } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { whatsappLink } from '@/lib/constants';

export function FinalCTA() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <div className="container final-cta__inner">
        <Reveal>
          <span className="eyebrow">YOUR MOVE</span>
          <h2 className="final-cta__title" id="final-cta-title">
            THE FIRST REP<br />IS <em>YOURS.</em>
          </h2>
          <p className="final-cta__second">MAKE THE COMMITMENT.</p>
        </Reveal>
        <Reveal className="final-cta__body" delay={0.1}>
          <p>
            YOU DON&apos;T HAVE TO BE READY. JUST BEGIN. Speak with the team about visiting, membership
            and getting started.
          </p>
          <div className="final-cta__actions">
            <Button href="/contact" variant="primary">CONTACT THE CLUB</Button>
            <Button
              href={whatsappLink("Hello PITBULL Gym, I'm ready to start. Can we talk?")}
              variant="outline"
              icon={<WhatsAppIcon size={16} />}
            >
              CHAT ON WHATSAPP
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
