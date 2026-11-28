import type { Metadata } from 'next';
import { SITE } from '@/lib/constants';

export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${SITE.url}${path}`;
  const ogImage = image || `${SITE.url}/og.jpg`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: SITE.fullName,
      locale: 'en_KE',
      url,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: SITE.fullName }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage] },
  };
}
