import { motion } from 'framer-motion';
import { Calendar, Clock, Flower2, Leaf, MapPin, Sparkles } from 'lucide-react';
import type { EventIconType, WeddingEvent } from '../data/weddingConfig';

interface EventCardProps {
  event: WeddingEvent;
  index: number;
}

function EventIcon({ type }: { type: EventIconType }) {
  const iconClass = 'h-5 w-5 text-wine';

  switch (type) {
    case 'flower':
      return <Flower2 className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'celebration':
      return <Sparkles className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'rings':
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={iconClass}
          aria-hidden="true"
        >
          <circle cx="9.25" cy="13" r="5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="14.75" cy="13" r="5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M12 5.2L13 6.5L12 7.8L11 6.5L12 5.2Z"
            stroke="#D3B17B"
            strokeWidth="1.2"
          />
        </svg>
      );
  }
}

export function EventCard({ event, index }: EventCardProps) {
  const timeDisplay = event.endTime
    ? `${event.startTime} – ${event.endTime}`
    : event.startTime;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.08, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full flex-col rounded-2xl border border-gold/30 bg-ivory p-6 shadow-[0_8px_30px_-18px_rgba(73,59,50,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_14px_34px_-16px_rgba(116,47,53,0.18)] sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          {event.subtitle && (
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-muted">
              {event.subtitle}
            </p>
          )}
          <h3 className="mt-1.5 font-serif text-2xl font-medium text-wine sm:text-[1.75rem]">
            {event.name}
          </h3>
        </div>
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-beige/45 transition-colors duration-300 group-hover:bg-beige/80">
          <EventIcon type={event.icon} />
        </span>
      </div>

      <div className="my-5 h-px w-full bg-gold/25" aria-hidden="true" />

      <dl className="space-y-2.5 text-sm text-body">
        {event.date && (
          <div className="flex items-start gap-2.5">
            <Calendar
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-muted"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div>
              <dt className="sr-only">Date</dt>
              <dd>{event.date}</dd>
            </div>
          </div>
        )}
        {timeDisplay && (
          <div className="flex items-start gap-2.5">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-muted"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div>
              <dt className="sr-only">Time</dt>
              <dd>{timeDisplay}</dd>
            </div>
          </div>
        )}
        {event.venue && (
          <div className="flex items-start gap-2.5">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-gold-muted"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div>
              <dt className="sr-only">Venue</dt>
              <dd>{event.venue}</dd>
            </div>
          </div>
        )}
      </dl>

      {event.description && (
        <p className="mt-5 border-t border-gold/20 pt-4 text-sm leading-relaxed text-muted">
          {event.description}
        </p>
      )}
    </motion.article>
  );
}
