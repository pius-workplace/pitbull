import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: '82vh' }}>
      <div className="container page-hero__inner">
        <div className="page-hero__meta"><i aria-hidden="true" />404 — PAGE NOT FOUND</div>
        <h1 className="page-hero__title">WRONG<br /><em>TURN.</em></h1>
        <p className="page-hero__copy">That page is not part of the PITBULL site. Head back to the homepage or contact the team.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 40 }}>
          <Button href="/" variant="primary">BACK TO HOME</Button>
          <Button href="/contact" variant="outline">CONTACT THE TEAM</Button>
        </div>
      </div>
    </section>
  );
}
