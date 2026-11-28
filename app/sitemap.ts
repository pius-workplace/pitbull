import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/constants';
import { services } from '@/lib/site-data';

const paths = [
  '',
  '/about',
  '/services',
  ...services.map((service) => service.href),
  '/training',
  '/coaches',
  '/why-pitbull',
  '/gallery',
  '/testimonials',
  '/membership',
  '/schedule',
  '/location',
  '/contact',
  '/privacy',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return paths.map((path) => ({
    url: `${SITE.url}${path || '/'}`,
    lastModified,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path.startsWith('/services/') ? 0.65 : 0.7,
  }));
}
