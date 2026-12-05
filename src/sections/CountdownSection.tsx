import { motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';
import { Countdown } from '../components/Countdown';
import { SectionHeading } from '../components/SectionHeading';

export function CountdownSection() {
  const { countdown, invitation } = weddingConfig;

  return (
    <section
      id="countdown"
      aria-label="Wedding Countdown"
      className="scroll-mt-16 bg-charcoal py-16 text-ivory sm:py-24 lg:scroll-mt-20 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={countdown.eyebrow}
          heading={countdown.heading}
          subtitle={`${invitation.displayDate} • ${invitation.timezone.replace('_', ' ')}`}
          dark
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <Countdown />
        </motion.div>
      </div>
    </section>
  );
}
