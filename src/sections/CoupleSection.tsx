import { motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';
import { EditorialDivider } from '../components/LotusMark';

export function CoupleSection() {
  const { couple } = weddingConfig;

  return (
    <section
      id="couple"
      aria-label="Couple Introduction"
      className="scroll-mt-16 border-t border-gold/20 bg-ivory py-16 sm:py-24 lg:scroll-mt-20 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Minimal Twin Rings Line-Art Accent */}
          <svg
            viewBox="0 0 84 44"
            fill="none"
            aria-hidden="true"
            className="mx-auto h-10 w-20 text-gold"
          >
            <circle cx="33" cy="24" r="13" stroke="currentColor" strokeWidth="1.25" />
            <circle cx="51" cy="24" r="13" stroke="currentColor" strokeWidth="1.25" />
            <path
              d="M42 6L44.2 9.2L42 12.4L39.8 9.2L42 6Z"
              stroke="#742F35"
              strokeWidth="1.1"
            />
          </svg>

          <p className="mt-5 text-xs font-medium uppercase tracking-[0.26em] text-muted">
            The Union
          </p>

          <div className="mt-6 grid grid-cols-1 items-center gap-5 md:grid-cols-[1fr_auto_1fr] md:gap-8">
            <div>
              <h2 className="font-serif text-3xl font-medium text-wine sm:text-4xl lg:text-[2.75rem]">
                {couple.groomHonorific ? `${couple.groomHonorific} ` : ''}
                {couple.groomName}
              </h2>
              {couple.groomParents && (
                <p className="mx-auto mt-2 max-w-xs text-balance text-sm leading-relaxed text-muted sm:max-w-none">
                  {couple.groomParents}
                </p>
              )}
            </div>

            <span
              className="font-serif text-3xl italic text-gold-muted sm:text-4xl"
              aria-hidden="true"
            >
              &amp;
            </span>

            <div>
              <h2 className="font-serif text-3xl font-medium text-wine sm:text-4xl lg:text-[2.75rem]">
                {couple.brideHonorific ? `${couple.brideHonorific} ` : ''}
                {couple.brideName}
              </h2>
              {couple.brideParents && (
                <p className="mx-auto mt-2 max-w-xs text-balance text-sm leading-relaxed text-muted sm:max-w-none">
                  {couple.brideParents}
                  {couple.brideOrigin && (
                    <span className="block">{couple.brideOrigin}</span>
                  )}
                </p>
              )}
            </div>
          </div>

          <EditorialDivider className="my-8" />

          <p className="font-serif text-xl italic text-body/90 sm:text-2xl">
            “{couple.tagline}”
          </p>
        </motion.div>
      </div>
    </section>
  );
}
