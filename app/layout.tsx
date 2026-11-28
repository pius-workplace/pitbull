import type { Metadata } from 'next';
import { Barlow_Condensed, DM_Sans } from 'next/font/google';
import './globals.css';
import { SiteShell } from '@/components/layout/SiteShell';
import { SITE } from '@/lib/constants';

const display = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-display',
  display: 'swap',
});

const body = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'PITBULL Fitness Club | Utawala, Nairobi', template: '%s | PITBULL Fitness Club' },
  description:
    'Built different. Strength, discipline and community in Utawala, Nairobi. Enquire about membership and training at PITBULL Fitness Club.',
  applicationName: SITE.fullName,
  keywords: ['gym Utawala', 'fitness club Nairobi', 'strength training Nairobi', 'PITBULL gym'],
  openGraph: {
    type: 'website',
    siteName: SITE.fullName,
    locale: 'en_KE',
    url: SITE.url,
    title: 'PITBULL Fitness Club | Built Different',
    description: 'Your strength. Your story. Train with intention in Utawala, Nairobi.',
  },
  robots: { index: true, follow: true },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'HealthClub',
  name: SITE.fullName,
  description: 'Fitness club in Utawala, Nairobi offering strength training and fitness guidance enquiries.',
  url: SITE.url,
  telephone: SITE.phones.map((phone) => phone.href.replace('tel:', '')),
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.plusCode,
    addressLocality: 'Utawala',
    addressRegion: 'Nairobi',
    addressCountry: 'KE',
  },
  areaServed: 'Nairobi, Kenya',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('motion-ready');",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
