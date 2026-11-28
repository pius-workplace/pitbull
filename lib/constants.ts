/**
 * Central business configuration. Presentation defaults are marked in comments
 * so the club owner can replace them without touching page components.
 */
export const SITE = {
  name: 'PITBULL',
  descriptor: 'FITNESS CLUB',
  fullName: 'PITBULL FITNESS CLUB',
  tagline: 'BUILT DIFFERENT.',
  location: 'Utawala, Nairobi, Kenya',
  plusCode: 'PX3M+JMQ',
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'http://localhost:3000',

  /** Presentation email — replace with the club's published inbox. */
  email: 'hello@pitbullfitnessclub.co.ke',

  phones: [
    { label: 'Main line', display: '+254 701 001368', href: 'tel:+254701001368' },
    { label: 'Second line', display: '+254 728 677784', href: 'tel:+254728677784' },
  ],

  whatsapp: {
    number: '254701001368',
    display: '+254 701 001368',
    base: 'https://wa.me/254701001368',
  },

  maps: {
    embed: 'https://www.google.com/maps?q=PX3M%2BJMQ%2C%20Utawala%2C%20Nairobi%2C%20Kenya&output=embed',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=PX3M%2BJMQ%2C%20Utawala%2C%20Nairobi%2C%20Kenya',
    search: 'https://www.google.com/maps/search/?api=1&query=PITBULL%20Gym%20Utawala%20Nairobi',
  },

  /** Presentation hours — replace with published opening hours. */
  hours: [
    { days: 'Monday – Friday', time: '5:30 AM – 10:00 PM' },
    { days: 'Saturday', time: '7:00 AM – 7:00 PM' },
    { days: 'Sunday', time: '8:00 AM – 2:00 PM' },
  ],

  /**
   * Presentation links point to platform search pages rather than invented
   * handles. Replace href values with the club's official profiles.
   */
  socials: [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/explore/tags/pitbullfitnessclub/',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/search/top?q=pitbull%20fitness%20club%20utawala',
    },
    {
      label: 'TikTok',
      href: 'https://www.tiktok.com/search?q=pitbull%20fitness%20club%20utawala',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/results?search_query=pitbull+fitness+club+utawala',
    },
  ],
} as const;

/** Alias used by the centralized presentation content. */
export const siteConfig = SITE;

/** Single source of truth for every published contact method. */
export const contactDetails = {
  email: SITE.email,
  phones: SITE.phones,
  whatsapp: SITE.whatsapp,
  address: {
    plusCode: SITE.plusCode,
    location: SITE.location,
    embed: SITE.maps.embed,
    directions: SITE.maps.directions,
    search: SITE.maps.search,
  },
  hours: SITE.hours,
  socials: SITE.socials,
} as const;

export function whatsappLink(message?: string): string {
  if (!message) return SITE.whatsapp.base;
  return `${SITE.whatsapp.base}?text=${encodeURIComponent(message)}`;
}
