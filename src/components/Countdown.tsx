import { useEffect, useState } from 'react';
import { weddingConfig } from '../data/weddingConfig';
import { getCountdownRemaining, type CountdownTime } from '../lib/date';

const pad = (n: number) => String(n).padStart(2, '0');

export function Countdown() {
  const { date, time, timezone } = weddingConfig.invitation;
  const [remaining, setRemaining] = useState<CountdownTime>(() =>
    getCountdownRemaining(date, time, timezone)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(getCountdownRemaining(date, time, timezone));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [date, time, timezone]);

  if (remaining.isPast) {
    return (
      <div
        className="mx-auto max-w-xl rounded-2xl border border-gold/30 bg-ivory/5 px-6 py-10 text-center"
        role="status"
      >
        <p className="font-serif text-2xl font-medium text-gold sm:text-3xl">
          {weddingConfig.countdown.pastTitle}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ivory/80 sm:text-base">
          {weddingConfig.countdown.pastSubtitle}
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: String(remaining.days).padStart(2, '0') },
    { label: 'Hours', value: pad(remaining.hours) },
    { label: 'Minutes', value: pad(remaining.minutes) },
    { label: 'Seconds', value: pad(remaining.seconds) },
  ];

  return (
    <div>
      <div
        role="group"
        aria-label={`Countdown to wedding on ${weddingConfig.invitation.displayDate}: ${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds remaining`}
        className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center rounded-xl border border-gold/25 bg-ivory/[0.04] px-4 py-6 sm:py-8"
          >
            <span className="font-serif text-4xl font-medium tabular-nums tracking-tight text-gold sm:text-5xl lg:text-6xl">
              {unit.value}
            </span>
            <span className="mt-2.5 text-[0.7rem] font-medium uppercase tracking-[0.26em] text-ivory/75">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
      <p className="sr-only">
        {remaining.days} days, {remaining.hours} hours, {remaining.minutes} minutes,{' '}
        {remaining.seconds} seconds remaining until {weddingConfig.invitation.displayDate}.
      </p>
    </div>
  );
}
