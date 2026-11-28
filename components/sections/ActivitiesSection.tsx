import {
  Activity,
  Dumbbell,
  HeartPulse,
  Move,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Trophy,
  UserCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { Reveal } from '@/components/animation/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { activities } from '@/lib/site-data';

const icons: LucideIcon[] = [
  Activity,
  Dumbbell,
  HeartPulse,
  Move,
  RotateCcw,
  Users,
  Sparkles,
  TrendingUp,
  UserCheck,
  Trophy,
];

export function ActivitiesSection({
  tone = 'dark',
  withHeading = true,
}: {
  tone?: 'dark' | 'light' | 'charcoal';
  withHeading?: boolean;
}) {
  return (
    <section
      className={`section section--${tone} activities-section`}
      id="activities"
      aria-labelledby="activities-title"
    >
      <div className="container">
        {withHeading && (
          <div className="activities-section__head" id="activities-title">
            <SectionHeading
              eyebrow="MORE WAYS TO TRAIN"
              title={<>FIND YOUR<br /><em>FOCUS.</em></>}
              copy="Strength, movement, conditioning and recovery all have a place here. Pick the work that fits the week you are having."
            />
          </div>
        )}

        <div className="activity-grid">
          {activities.map((activity, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal className="activity-card" key={activity.id} delay={(index % 5) * 0.04}>
                <span className="activity-card__icon"><Icon size={19} aria-hidden="true" /></span>
                <span className="activity-card__focus">{activity.focus}</span>
                <h3>{activity.name}</h3>
                <p>{activity.description}</p>
              </Reveal>
            );
          })}
        </div>
        <p className="activities-section__note">
          Activity list is editable presentation content. Session formats and availability can be confirmed with the team.
        </p>
      </div>
    </section>
  );
}
