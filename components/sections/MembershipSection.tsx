import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/animation/Reveal';
import { membershipPlans, formatKes } from '@/lib/site-data';
import { whatsappLink } from '@/lib/constants';

export function MembershipSection() {
  return (
    <section className="section section--dark membership" id="membership" aria-labelledby="membership-title">
      <div className="container">
        <div className="membership__head">
          <Reveal>
            <span className="eyebrow">MEMBERSHIP</span>
            <h2 className="membership__statement" id="membership-title">
              MAKE THE<br />COMMIT<em>MENT.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p>
              Choose the level of commitment that fits your routine. Every plan starts with the same thing:
              showing up.
            </p>
            <Link className="under-link membership__all" href="/membership">
              FULL MEMBERSHIP DETAILS <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="membership__plans">
          {membershipPlans.map((plan, index) => (
            <Reveal
              className={`plan ${plan.featured ? 'plan--featured' : ''}`}
              key={plan.id}
              delay={index * 0.07}
            >
              <div className="plan__top">
                <span className="eyebrow">{plan.tagline}</span>
                <h3>{plan.name}</h3>
              </div>
              <div className="plan__price">
                <strong>{formatKes(plan.priceKes)}</strong>
                <span>PER MONTH</span>
              </div>
              <p className="plan__description">{plan.description}</p>
              <ul className="plan__benefits">
                {plan.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
              </ul>
              <a
                className={`btn ${plan.featured ? 'btn--primary' : 'btn--outline'} btn--block`}
                href={whatsappLink(
                  `Hello PITBULL Gym, I'd like to enquire about the ${plan.name} plan at ${formatKes(plan.priceKes)} per month.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{plan.ctaLabel}</span><ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </div>

        <p className="membership__note">Indicative monthly pricing for this presentation. Confirm the current rate and inclusions with the club.</p>
      </div>
    </section>
  );
}
