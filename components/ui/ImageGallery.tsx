"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { galleryImages, type GalleryImage } from "@/lib/site-data";
import { Lightbox } from "@/components/ui/Lightbox";

const categories = ["All", "Training", "The space", "Atmosphere"] as const;
type Category = (typeof categories)[number];

export function ImageGallery({
  images = galleryImages,
}: {
  images?: GalleryImage[];
}) {
  const [category, setCategory] = useState<Category>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible =
    category === "All"
      ? images
      : images.filter((image) => image.category === category);

  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(() => {
    setOpenIndex((current) =>
      current === null ? null : (current + 1) % visible.length,
    );
  }, [visible.length]);
  const previous = useCallback(() => {
    setOpenIndex((current) =>
      current === null ? null : (current - 1 + visible.length) % visible.length,
    );
  }, [visible.length]);

  return (
    <div className="gallery">
      <div
        className="gallery__filters"
        role="group"
        aria-label="Filter photographs"
      >
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? "is-active" : ""}
            aria-pressed={category === item}
            onClick={() => {
              setCategory(item);
              setOpenIndex(null);
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="gallery__grid">
        {visible.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            type="button"
            className={`gallery__item gallery__item--${image.ratio}`}
            style={{ animationDelay: `${Math.min(index, 11) * 0.045}s` }}
            onClick={() => setOpenIndex(index)}
            aria-label={`Open image: ${image.alt}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
              className="gallery__image"
            />
            <span className="gallery__overlay" aria-hidden="true">
              <Expand size={22} />
            </span>
            <span className="gallery__caption">{image.category}</span>
          </button>
        ))}
      </div>

      <p className="gallery__hint">Select an image to view it full screen.</p>

      {openIndex !== null && visible[openIndex] && (
        <Lightbox
          images={visible}
          index={openIndex}
          onClose={close}
          onNext={next}
          onPrevious={previous}
        />
      )}
    </div>
  );
}
