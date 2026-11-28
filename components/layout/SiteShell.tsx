import { MotionProvider } from '@/components/animation/MotionProvider';
import { PageTransition } from '@/components/animation/PageTransition';
import { SiteLoader } from '@/components/animation/SiteLoader';
import { Header } from '@/components/layout/Header';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat';

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <SiteLoader />
      <Header />
      <PageTransition>
        <main id="main-content">{children}</main>
        <SiteFooter />
      </PageTransition>
      <WhatsAppFloat />
    </MotionProvider>
  );
}
