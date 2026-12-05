import { motion } from 'framer-motion';
import { EditorialDivider } from './LotusMark';

interface SectionHeadingProps {
  eyebrow: string;
  heading: string;
  subtitle?: string;
  dark?: boolean;
  align?: 'center' | 'left';
}

export function SectionHeading({
  eyebrow,
  heading,
  subtitle,
  dark = false,
  align = 'center',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-xl text-left'}
    >
      <p
        className={`text-xs font-medium uppercase tracking-[0.26em] ${
          dark ? 'text-gold' : 'text-muted'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-ivory' : 'text-wine'
        }`}
      >
        {heading}
      </h2>
      {isCentered ? (
        <EditorialDivider className="mt-5" />
      ) : (
        <div className="mt-4 h-px w-16 bg-gold/65" aria-hidden="true" />
      )}
      {subtitle && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-[1.0625rem] ${
            dark ? 'text-ivory/80' : 'text-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
