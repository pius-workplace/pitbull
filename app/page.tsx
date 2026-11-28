import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/metadata';
import { HeroSection } from '@/components/sections/HeroSection';
import { BrandStatement } from '@/components/sections/BrandStatement';
import { TrainingSection } from '@/components/sections/TrainingSection';
import { ManifestoSection } from '@/components/sections/ManifestoSection';
import { WhyPitbullSection } from '@/components/sections/WhyPitbullSection';
import { FacilitiesSection } from '@/components/sections/FacilitiesSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { MembershipSection } from '@/components/sections/MembershipSection';
import { SchedulePreview } from '@/components/sections/SchedulePreview';
import { LocationSection } from '@/components/sections/LocationSection';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { ActivitiesSection } from '@/components/sections/ActivitiesSection';
import { Reveal } from '@/components/animation/Reveal';
import { ImageGallery } from '@/components/ui/ImageGallery';
import { galleryImages } from '@/lib/site-data';

export const metadata: Metadata = pageMetadata({
  title: 'PITBULL Fitness Club | Built Different',
  description:
    'Your strength. Your story. Strength training, conditioning, coaching and membership in Utawala, Nairobi.',
  path: '/',
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandStatement />
      <TrainingSection />
      <ActivitiesSection tone="charcoal" />
      <ManifestoSection />
      <WhyPitbullSection />
      <FacilitiesSection />

      <section className="section section--dark" id="gallery" aria-labelledby="home-gallery-title">
        <div className="container">
          <div className="gallery-page__intro">
            <Reveal>
              <span className="eyebrow">INSIDE PITBULL</span>
              <h2 id="home-gallery-title">SEE THE<br /><em>STANDARD.</em></h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p>A look at the room, the equipment and the work that happens here.</p>
              <Link className="under-link" href="/gallery">VIEW FULL GALLERY</Link>
            </Reveal>
          </div>
          <Reveal variant="clip" delay={0.1}>
            <ImageGallery images={galleryImages.slice(0, 6)} />
          </Reveal>
        </div>
      </section>

      <TestimonialsSection />
      <MembershipSection />
      <SchedulePreview />
      <LocationSection />
      <FinalCTA />
    </>
  );
}
