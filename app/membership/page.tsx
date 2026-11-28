import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Phone } from 'lucide-react';
import { pageMetadata } from '@/lib/metadata';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/animation/Reveal';
import { EnquiryForm } from '@/components/ui/EnquiryForm';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { SITE, whatsappLink } from '@/lib/constants';
import { enquiryTopics, formatKes, imagery, membershipFaqs, membershipPlans } from '@/lib/site-data';

export const metadata: Metadata = pageMetadata({
  title: 'Membership at PITBULL',
  description:
    `Indicative monthly membership plans from ${formatKes(membershipPlans[0].priceKes)} at PITBULL Fitness Club, Utawala, Nairobi. Enquire to confirm current rates.`,
  path: '/membership',
});

const steps = [
  {
    label: 'FIRST',
    title: 'TELL US YOUR GOAL',
    body: 'Send an enquiry or WhatsApp the team. Say what you want from training and ask anything you need to know.',
  },
  {
    label: 'THEN',
    title: 'SEE THE FLOOR',
    body: 'Visit the gym, look around and get current membership information directly from the team.',
  },
  {
    label: 'FINALLY',
    title: 'START SHOWING UP',
    body: 'Choose the plan that fits your routine. The first rep is yours; the rest is built one session at a time.',
  },
];

export default async function MembershipPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const params = await searchParams;
  const topic = enquiryTopics.some((item) => item.value === params.topic) ? params.topic! : 'membership';

  return (
    <>
      <PageHero
        eyebrow="MEMBERSHIP"
        title={<>MAKE THE<br /><em>COMMITMENT.</em></>}
        copy="Choose the level of commitment that fits your routine. Every plan starts with the same thing: showing up."
        image={imagery.gymDark}
        imageAlt="Athlete training in a dark gym"
        tone="dark"
      />

      <section className="section section--dark membership-page">
        <div className="container">
          <Reveal className="membership-page__intro">
            <span className="eyebrow">THE PLANS</span>
            <h2>CHOOSE YOUR<br /><em>COMMITMENT.</em></h2>
            <p>Indicative monthly pricing for this presentation. Confirm the current rate and inclusions with the club.</p>
          </Reveal>

          <div className="membership-page__plans">
            {membershipPlans.map((plan, index) => (
              <Reveal className={`membership-row ${plan.featured ? 'membership-row--featured' : ''}`} key={plan.id} delay={index * 0.06}>
                <div className="membership-row__name">
                  <span className="eyebrow">{plan.tagline}</span>
                  <h3>{plan.name}</h3>
                </div>
                <div className="membership-row__price">
                  <strong>{formatKes(plan.priceKes)}</strong>
                  <span>PER MONTH</span>
                </div>
                <div className="membership-row__benefits">
                  <p>{plan.description}</p>
                  <ul>{plan.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
                </div>
                <div className="membership-row__action">
                  <a
                    className={`btn ${plan.featured ? 'btn--primary' : 'btn--outline'}`}
                    href={whatsappLink(
                      `Hello PITBULL Gym, I'd like to enquire about the ${plan.name} plan at ${formatKes(plan.priceKes)} per month.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{plan.ctaLabel}</span><ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="membership-page__direct" delay={0.1} stagger>
            <a
              data-reveal-item
              className="under-link"
              href={whatsappLink("Hello PITBULL Gym, I'd like to enquire about membership options.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={15} /> WHATSAPP THE TEAM
            </a>
            <a data-reveal-item className="under-link" href={SITE.phones[0].href}>
              <Phone size={14} aria-hidden="true" /> CALL {SITE.phones[0].display}
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section section--light">
        <div className="container membership-steps">
          <Reveal className="membership-steps__copy">
            <span className="eyebrow">HOW IT WORKS</span>
            <h2>THREE STEPS.<br /><em>ONE DECISION.</em></h2>
            <p>Getting started should be simple. Here is the path from first question to first session.</p>
          </Reveal>
          <Reveal className="membership-steps__list" stagger>
            {steps.map((step) => (
              <div className="membership-step" key={step.label} data-reveal-item>
                <span>{step.label}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section section--charcoal">
        <div className="container membership-enquiry">
          <Reveal className="membership-enquiry__copy">
            <span className="eyebrow">ENQUIRY</span>
            <h2>ASK ABOUT<br /><em>MEMBERSHIP.</em></h2>
            <p>
              Send a message and the team will come back to you with current options, visiting details and
              answers to your questions.
            </p>
            <Link className="under-link" href="/contact">
              MORE CONTACT OPTIONS <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <EnquiryForm defaultTopic={topic} heading="MEMBERSHIP ENQUIRY" idPrefix="membership-form" />
          </Reveal>
        </div>
      </section>

      <section className="section section--light membership-faq">
        <div className="container membership-faq__inner">
          <Reveal>
            <span className="eyebrow">GOOD TO KNOW</span>
            <h2>QUESTIONS,<br /><em>ANSWERED.</em></h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="faq">
              {membershipFaqs.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
