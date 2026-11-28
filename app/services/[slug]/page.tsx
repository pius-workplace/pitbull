import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/animation/Reveal';
import { ParallaxImage } from '@/components/animation/ParallaxImage';
import { Button } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { whatsappLink } from '@/lib/constants';
import { activities, services } from '@/lib/site-data';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return pageMetadata({
    title: 'Service not found',
    description: 'The requested PITBULL training service could not be found.',
    path: `/services/${slug}`,
  });

  return pageMetadata({
    title: `${service.title} at PITBULL`,
    description: service.summary,
    path: service.href,
    image: service.image,
  });
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const serviceIndex = services.findIndex((item) => item.slug === slug);
  if (serviceIndex < 0) notFound();

  const service = services[serviceIndex];
  const nextService = services[(serviceIndex + 1) % services.length];
  const related = service.relatedActivityIds
    .map((id) => activities.find((activity) => activity.id === id))
    .filter((activity): activity is (typeof activities)[number] => Boolean(activity));
  const message = `Hello PITBULL Gym, I'd like to ask about ${service.title.toLowerCase()}.`;

  return (
    <>
      <PageHero
        eyebrow={`SERVICE / ${service.kicker}`}
        title={<>{service.title.split(' ').slice(0, -1).join(' ')}<br /><em>{service.title.split(' ').slice(-1)[0]}.</em></>}
        copy={service.detail}
        tone="light"
      >
        <Button href={whatsappLink(message)} variant="primary" icon={<WhatsAppIcon size={16} />}>
          ENQUIRE ON WHATSAPP
        </Button>
      </PageHero>

      <section className="section section--dark service-page__overview">
        <div className="container split">
          <Reveal className="split__media" variant="clip">
            <ParallaxImage
              src={service.image}
              alt={service.alt}
              sizes="(max-width: 1050px) 100vw, 50vw"
              amount={5}
            />
          </Reveal>
          <Reveal className="split__copy" delay={0.08}>
            <span className="eyebrow">WHAT IT IS</span>
            <h2>TRAIN WITH<br /><em>INTENTION.</em></h2>
            <p>{service.whatItInvolves}</p>
            <ul className="service-page__bullets">
              {service.bullets.map((bullet) => (
                <li key={bullet}><Check size={15} aria-hidden="true" /> {bullet}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--light service-page__guide">
        <div className="container">
          <div className="service-page__guide-head">
            <Reveal>
              <span className="eyebrow">PLAN YOUR SESSION</span>
              <h2>WHO IT IS<br /><em>FOR.</em></h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p>{service.summary}</p>
            </Reveal>
          </div>

          <div className="service-page__guide-grid">
            <Reveal className="service-page__guide-card" variant="up">
              <span>01 / SUITABLE FOR</span>
              <p>{service.suitableFor}</p>
            </Reveal>
            <Reveal className="service-page__guide-card" variant="right" delay={0.06}>
              <span>02 / TYPICAL SESSION</span>
              <p>{service.typicalSession}</p>
            </Reveal>
            <Reveal className="service-page__guide-card" variant="left" delay={0.12}>
              <span>03 / BENEFITS</span>
              <ul>
                {service.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--charcoal service-page__activities">
        <div className="container">
          <div className="service-page__activities-head">
            <Reveal>
              <span className="eyebrow">RELATED WORK</span>
              <h2>BUILD THE<br /><em>HABIT.</em></h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p>These activities sit alongside {service.title.toLowerCase()} and can be shaped around your current level.</p>
            </Reveal>
          </div>
          <div className="activity-grid">
            {related.map((activity, index) => (
              <Reveal className="activity-card" key={activity.id} delay={index * 0.05}>
                <span>{activity.focus}</span>
                <h3>{activity.name}</h3>
                <p>{activity.description}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="service-page__next">
            <span>NEXT SERVICE</span>
            <a href={nextService.href}>
              <strong>{nextService.title}</strong><ArrowUpRight size={20} aria-hidden="true" />
            </a>
          </Reveal>
          <Reveal className="service-page__actions">
            <Button href="/schedule" variant="outline">VIEW THE SCHEDULE</Button>
            <Button href="/contact?topic=coaching" variant="primary" icon={<ArrowRight size={16} />}>
              TALK TO THE TEAM
            </Button>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
