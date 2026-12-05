import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { LotusMark } from '../components/LotusMark';
import { ShareButton } from '../components/ShareButton';

export function ClosingSection() {
  const { couple, closing, invitation } = weddingConfig;

  return (
    <footer
      aria-label="Closing and Sharing"
      className="border-t border-gold/25 bg-ivory py-20 text-center sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <LotusMark className="mx-auto h-10 w-12 text-gold-muted" />

          <p className="mt-6 font-serif text-2xl font-normal leading-relaxed text-body sm:text-3xl">
            {closing.message}
          </p>

          {closing.compliments && (
            <p className="mt-4 text-sm italic text-muted">
              {closing.compliments}
            </p>
          )}

          <p className="mt-6 text-xs uppercase tracking-[0.22em] text-muted">
            {closing.signOff}
          </p>

          <p className="mt-2 font-serif text-3xl font-medium text-wine sm:text-4xl">
            {couple.groomName} <span className="italic text-gold-muted">&amp;</span>{' '}
            {couple.brideName}
          </p>

          <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-xs uppercase tracking-[0.22em] text-muted sm:tracking-[0.26em]">
            <span>{invitation.displayDate}</span>
            <span className="hidden text-gold-muted sm:inline" aria-hidden="true">
              •
            </span>
            <span>{invitation.muhurthamTime}</span>
          </p>

          <div className="mt-9">
            <ShareButton />
          </div>

          <div className="mt-14 border-t border-gold/20 pt-8">
            <a
              href="#hero"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-muted transition-colors hover:text-wine"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to top</span>
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
