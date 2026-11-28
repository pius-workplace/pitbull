import { SITE } from '@/lib/constants';

export function MapEmbed({ className = '' }: { className?: string }) {
  return (
    <div className={`map-frame ${className}`}>
      <iframe
        src={SITE.maps.embed}
        title="Map showing PITBULL Fitness Club in Utawala, Nairobi"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
