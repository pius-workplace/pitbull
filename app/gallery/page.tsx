import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/PageHero";
import { ImageGallery } from "@/components/ui/ImageGallery";
import { Reveal } from "@/components/animation/Reveal";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { imagery } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Gallery — PITBULL Fitness Club",
  description:
    "Training, equipment and atmosphere. Explore the PITBULL Fitness Club image gallery in Utawala, Nairobi.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="GALLERY"
        title={
          <>
            THE SPACE.
            <br />
            <em>THE WORK.</em>
          </>
        }
        copy="An editorial view of training, equipment and atmosphere. Filter a category or open any image for a closer look."
        image={imagery.introDetail}
        imageAlt="Training equipment captured in detail"
      />

      <section className="section section--dark gallery-page">
        <div className="container">
          <Reveal className="gallery-page__intro">
            <span className="eyebrow">INSIDE PITBULL</span>
            <p>
              Photography that reflects the feeling of the floor: focused, raw
              and built around the work.
            </p>
          </Reveal>
          <ImageGallery />
        </div>
      </section>

      <section className="section section--light">
        <div className="container gallery-page__visit">
          <Reveal>
            <span className="eyebrow">SEE IT FOR YOURSELF</span>
            <h2>COME SEE THE FLOOR.</h2>
            <p>
              Photography only tells part of the story. Visit the club, ask
              questions and decide if this is your place.
            </p>
            <Link className="under-link" href="/location">
              FIND PITBULL IN UTAWALA{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
