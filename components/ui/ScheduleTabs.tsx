'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight, Clock3, UserRound, X } from 'lucide-react';
import {
  periodLabels,
  scheduleCategories,
  scheduleDays,
  scheduleSessions as defaultSessions,
  type ScheduleCategory,
  type ScheduleDay,
  type SchedulePeriod,
  type ScheduleSession,
} from '@/lib/site-data';
import { whatsappLink } from '@/lib/constants';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

const dayNames: Record<ScheduleDay, string> = {
  Mon: 'Monday',
  Tue: 'Tuesday',
  Wed: 'Wednesday',
  Thu: 'Thursday',
  Fri: 'Friday',
  Sat: 'Saturday',
  Sun: 'Sunday',
};

const periods: SchedulePeriod[] = ['morning', 'afternoon', 'evening'];
const periodFilters: Array<SchedulePeriod | 'All'> = ['All', ...periods];

export function ScheduleTabs({
  sessions,
  compact = false,
}: {
  sessions?: ScheduleSession[];
  compact?: boolean;
}) {
  const sessionList = sessions ?? defaultSessions;
  const [activeDay, setActiveDay] = useState<ScheduleDay>('Mon');
  const [category, setCategory] = useState<ScheduleCategory | 'All'>('All');
  const [period, setPeriod] = useState<SchedulePeriod | 'All'>('All');
  const [weekOffset, setWeekOffset] = useState(0);
  const [selected, setSelected] = useState<ScheduleSession | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const weekLabel = weekOffset === 0 ? 'This week' : weekOffset === 1 ? 'Next week' : `Week ${weekOffset + 1}`;

  const daySessions = useMemo(
    () =>
      sessionList.filter(
        (session) =>
          session.day === activeDay &&
          (category === 'All' || session.category === category) &&
          (period === 'All' || session.period === period),
      ),
    [sessionList, activeDay, category, period],
  );

  const visible = compact ? daySessions.slice(0, 5) : daySessions;
  const groups = periods
    .map((item) => ({ period: item, items: visible.filter((session) => session.period === item) }))
    .filter((group) => group.items.length > 0);

  const closeDrawer = () => setSelected(null);

  const openSession = (session: ScheduleSession, event: React.MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = event.currentTarget;
    setSelected(session);
  };

  const resetDrawer = () => setSelected(null);

  const selectDay = (day: ScheduleDay) => {
    setActiveDay(day);
    resetDrawer();
  };

  const goWeek = (direction: -1 | 1) => {
    setWeekOffset((current) => Math.max(0, current + direction));
    resetDrawer();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % scheduleDays.length
        : (index - 1 + scheduleDays.length) % scheduleDays.length;
    selectDay(scheduleDays[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus();
    };
  }, [selected]);

  const bookingMessage = selected
    ? `Hello PITBULL Gym, I'd like to enquire about ${selected.title} on ${dayNames[activeDay]} (${weekLabel.toLowerCase()}) at ${selected.start}.`
    : '';

  return (
    <div className={`schedule ${compact ? 'schedule--compact' : ''}`}>
      <div className="schedule__toolbar">
        <div className="schedule__bar">
          <div className="schedule__week" aria-label="Weekly navigation">
            <button
              type="button"
              onClick={() => goWeek(-1)}
              disabled={weekOffset === 0}
              aria-label="Previous week"
            >
              <ChevronLeft size={17} />
            </button>
            <span aria-live="polite">{weekLabel}</span>
            <button type="button" onClick={() => goWeek(1)} aria-label="Next week">
              <ChevronRight size={17} />
            </button>
          </div>

          <div className="schedule__periods" role="group" aria-label="Filter sessions by time of day">
            {periodFilters.map((item) => (
              <button
                key={item}
                type="button"
                className={period === item ? 'is-active' : ''}
                aria-pressed={period === item}
                onClick={() => { setPeriod(item); resetDrawer(); }}
              >
                {item === 'All' ? 'All times' : periodLabels[item].toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="schedule__tabs" role="tablist" aria-label="Choose a day">
          {scheduleDays.map((day, index) => (
            <button
              key={day}
              ref={(node) => { tabRefs.current[index] = node; }}
              type="button"
              role="tab"
              id={`schedule-tab-${day}`}
              aria-controls="schedule-panel"
              aria-selected={activeDay === day}
              tabIndex={activeDay === day ? 0 : -1}
              className={`schedule__tab ${activeDay === day ? 'is-active' : ''}`}
              onClick={() => selectDay(day)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <span>{day}</span>
              <small>{dayNames[day].slice(0, 3)}</small>
            </button>
          ))}
        </div>

        <div className="schedule__filters" role="group" aria-label="Filter sessions by category">
          {scheduleCategories.map((item) => (
            <button
              key={item}
              type="button"
              className={category === item ? 'is-active' : ''}
              aria-pressed={category === item}
              onClick={() => { setCategory(item); resetDrawer(); }}
            >
              {item === 'All' ? 'All sessions' : item}
            </button>
          ))}
        </div>
      </div>

      <div
        className="schedule__panel"
        id="schedule-panel"
        role="tabpanel"
        aria-labelledby={`schedule-tab-${activeDay}`}
      >
        <div className="schedule__panel-head">
          <span className="eyebrow">{dayNames[activeDay].toUpperCase()} / {weekLabel.toUpperCase()}</span>
          <span aria-live="polite">
            {visible.length} {visible.length === 1 ? 'session' : 'sessions'}
          </span>
        </div>

        {groups.length ? (
          groups.map((group) => (
            <div key={group.period} className={`session-group session-group--${group.period}`}>
              <div className="session-group__label">
                <span>{periodLabels[group.period]}</span>
                <i aria-hidden="true" />
              </div>
              <ul className="session-list">
                {group.items.map((session) => (
                  <li key={session.id} className="session-card">
                    <button
                      type="button"
                      className="session-card__summary"
                      aria-haspopup="dialog"
                      onClick={(event) => openSession(session, event)}
                    >
                      <span className="session-card__time">
                        <strong>{session.start}</strong>
                        <small>to {session.end}</small>
                      </span>
                      <span className="session-card__main">
                        <strong>{session.title}</strong>
                        <small>{session.category} · {session.level}</small>
                      </span>
                      <span className="session-card__trainer">{session.trainer}</span>
                      <span className="session-card__toggle" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <div className="schedule__empty">
            <p>No sessions match those filters.</p>
            <p className="schedule__empty-copy">
              Choose another day, time or category, or ask the team for a session that fits your schedule.
            </p>
            <Link className="under-link" href="/contact">
              ASK ABOUT TRAINING TIMES <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {!compact && (
        <div className="schedule__foot">
          <p>Proposed weekly timetable. Times, categories and trainer names are presentation defaults. Confirm a session with the team before visiting.</p>
          <Link className="btn btn--primary" href="/membership">
            <span>JOIN PITBULL</span><ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      )}

      {selected && (
        <div className="session-drawer" role="presentation">
          <button
            className="session-drawer__backdrop"
            type="button"
            onClick={closeDrawer}
            aria-label="Close session details"
          />
          <div className="session-drawer__panel" role="dialog" aria-modal="true" aria-labelledby="session-drawer-title">
            <div className="session-drawer__top">
              <span className="eyebrow">PROPOSED SESSION</span>
              <button ref={closeRef} type="button" onClick={closeDrawer} aria-label="Close session details">
                <X size={20} />
              </button>
            </div>

            <h2 id="session-drawer-title">{selected.title}</h2>
            <p className="session-drawer__description">{selected.description}</p>

            <dl className="session-drawer__facts">
              <div>
                <dt><Clock3 size={14} aria-hidden="true" /> Time</dt>
                <dd>{dayNames[activeDay]}, {weekLabel.toLowerCase()} · {selected.start} to {selected.end}</dd>
              </div>
              <div>
                <dt><UserRound size={14} aria-hidden="true" /> Coach</dt>
                <dd>{selected.trainer}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>{selected.category}</dd>
              </div>
              <div>
                <dt>Level</dt>
                <dd>{selected.level}</dd>
              </div>
            </dl>

            <p className="session-drawer__note">
              This is demonstration timetable content. Availability and coaching assignments must be confirmed before booking.
            </p>

            <div className="session-drawer__actions">
              <a
                className="btn btn--primary"
                href={whatsappLink(bookingMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={16} /><span>ENQUIRE ON WHATSAPP</span>
              </a>
              <Link className="btn btn--outline" href="/membership">
                <span>VIEW MEMBERSHIP</span><ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
