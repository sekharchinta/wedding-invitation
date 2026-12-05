import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { getCountdownRemaining, type CountdownTime } from '../lib/date';
import { CelebrationBurst } from './CelebrationBurst';
import { LotusMark } from './LotusMark';

const pad = (n: number) => String(n).padStart(2, '0');

function isCelebratePreviewForced(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('celebrate') === '1';
}

function getEffectiveRemaining(
  date: string,
  time: string,
  timezone: string
): CountdownTime {
  if (isCelebratePreviewForced()) {
    return { totalMs: 0, days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return getCountdownRemaining(date, time, timezone);
}

export function Countdown() {
  const { date, time, timezone } = weddingConfig.invitation;
  const [remaining, setRemaining] = useState<CountdownTime>(() =>
    getEffectiveRemaining(date, time, timezone)
  );
  const [burstKey, setBurstKey] = useState<number>(() =>
    getEffectiveRemaining(date, time, timezone).isPast ? 1 : 0
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = getEffectiveRemaining(date, time, timezone);
      setRemaining((prev) => {
        if (next.isPast && !prev.isPast) {
          setBurstKey((k) => k + 1);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [date, time, timezone]);

  if (remaining.isPast) {
    return (
      <>
        <CelebrationBurst burstKey={burstKey} />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-xl overflow-hidden rounded-2xl border border-gold/45 bg-gradient-to-b from-ivory/[0.08] to-ivory/[0.03] px-6 py-10 text-center shadow-[0_0_50px_-15px_rgba(211,177,123,0.28)] sm:px-10"
          role="status"
        >
          <LotusMark className="mx-auto h-9 w-11 text-gold" />

          <p className="mt-4 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-gold/85">
            Srirasthu • Subhamasthu • Congratulations
          </p>

          <p className="mt-2 font-serif text-3xl font-medium leading-snug text-gold sm:text-4xl">
            {weddingConfig.countdown.pastTitle}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-ivory/85 sm:text-base">
            {weddingConfig.countdown.pastSubtitle}
          </p>

          <button
            type="button"
            onClick={() => setBurstKey((k) => k + 1)}
            className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-gold/55 bg-gold/10 px-6 py-2 text-xs font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:bg-gold/20"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Replay Celebration</span>
          </button>
        </motion.div>
      </>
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
