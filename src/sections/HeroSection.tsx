import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { PetalLayer } from '../components/PetalLayer';

export function HeroSection() {
  const { auspiciousInvocation, couple, invitation } = weddingConfig;

  return (
    <section
      id="hero"
      aria-label="Wedding Invitation Hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-ivory pt-[4.5rem] pb-10 sm:pt-20 sm:pb-14 lg:pt-24 lg:pb-16"
    >
      {/* Subtle warm radial atmosphere behind central invitation copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,222,208,0.52)_0%,rgba(248,244,236,0.92)_58%,rgba(248,244,236,1)_100%)]"
      />

      {/* Restrained drifting petals */}
      <PetalLayer />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-[1fr_minmax(350px,490px)_1fr] lg:gap-6 xl:gap-10">
          {/* Mobile / Tablet Paired Artwork Row */}
          <div className="mx-auto grid w-full max-w-sm grid-cols-2 items-end gap-2 sm:max-w-md sm:gap-4 lg:hidden">
            <motion.figure
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center"
            >
              <img
                src="/images/ganapathi-hero.webp"
                alt="Fine-art devotional illustration of Lord Ganapathi seated gracefully on a blooming lotus"
                width={896}
                height={1200}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-auto max-h-[175px] w-auto object-contain object-center mix-blend-multiply sm:max-h-[250px]"
              />
            </motion.figure>

            <motion.figure
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center"
            >
              <img
                src="/images/radha-krishna-hero.webp"
                alt="Fine-art devotional illustration of Radha and Krishna standing together with flute and lotus"
                width={896}
                height={1200}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-auto max-h-[175px] w-auto object-contain object-center mix-blend-multiply sm:max-h-[250px]"
              />
            </motion.figure>
          </div>

          {/* Desktop Left: Lord Ganapathi */}
          <motion.figure
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex lg:justify-center"
          >
            <img
              src="/images/ganapathi-hero.webp"
              alt="Fine-art devotional illustration of Lord Ganapathi seated gracefully on a blooming lotus"
              width={896}
              height={1200}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-auto max-h-[540px] w-full max-w-[380px] object-contain object-center mix-blend-multiply xl:max-h-[610px] xl:max-w-[420px]"
            />
          </motion.figure>

          {/* Central Invitation Typography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-lg text-center"
          >
            {auspiciousInvocation && (
              <p className="whitespace-nowrap text-[0.625rem] font-medium uppercase tracking-[0.12em] text-gold-muted sm:text-[0.7rem] sm:tracking-[0.24em]">
                {auspiciousInvocation}
              </p>
            )}

            <p className="mt-1.5 font-serif text-lg italic text-body sm:mt-2 sm:text-2xl">
              {invitation.titleText}
            </p>

            {/* Animated champagne gold hairline */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto my-3 h-px w-16 origin-center bg-gold/80 sm:my-3.5 sm:w-20"
              aria-hidden="true"
            />

            <p className="text-balance text-[0.75rem] font-semibold uppercase leading-snug tracking-[0.1em] text-wine/90 sm:text-sm sm:tracking-[0.16em]">
              {invitation.introductoryText}
            </p>

            <p className="mx-auto mt-1.5 max-w-md text-balance text-xs leading-relaxed text-muted sm:mt-2 sm:text-sm">
              {invitation.subheadingText}
            </p>

            <h1 className="mt-4 font-serif text-[2.35rem] font-medium leading-[1.08] tracking-tight text-wine sm:mt-5 sm:text-5xl xl:text-[3.35rem]">
              <span className="block">
                {couple.groomHonorific && (
                  <span className="block text-sm font-normal italic tracking-normal text-muted sm:mr-2 sm:inline sm:text-2xl sm:text-body/80">
                    {couple.groomHonorific}
                  </span>
                )}
                {couple.groomName}
              </span>
              <span
                className="my-1 block font-serif text-xl font-normal italic text-gold-muted sm:my-1.5 sm:text-3xl"
                aria-label="with"
              >
                with
              </span>
              <span className="block">
                {couple.brideHonorific && (
                  <span className="block text-sm font-normal italic tracking-normal text-muted sm:mr-2 sm:inline sm:text-2xl sm:text-body/80">
                    {couple.brideHonorific}
                  </span>
                )}
                {couple.brideName}
              </span>
            </h1>

            {couple.brideParents && (
              <p className="mx-auto mt-2.5 max-w-sm text-balance text-xs leading-relaxed text-muted sm:mt-3 sm:max-w-md sm:text-sm">
                ({couple.brideParents}
                {couple.brideOrigin ? `, ${couple.brideOrigin}` : ''})
              </p>
            )}

            <div className="mt-4 inline-flex flex-col items-center border-y border-gold/45 px-4 py-2 sm:mt-5 sm:px-5 sm:py-2.5">
              <span className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-body sm:text-sm sm:tracking-[0.24em]">
                {invitation.displayDate}
              </span>
              <span className="mt-0.5 text-xs font-medium text-wine">
                {invitation.muhurthamTime}
              </span>
            </div>

            {invitation.lagnamDetails && (
              <p className="mt-2 text-balance text-[0.72rem] italic text-muted sm:mt-2.5 sm:text-xs">
                ({invitation.lagnamDetails})
              </p>
            )}

            <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:mt-6 sm:flex-row">
              <a
                href="#couple"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-wine px-7 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory shadow-[0_10px_24px_-12px_rgba(116,47,53,0.65)] transition-all hover:bg-wine-dark sm:min-h-[48px] sm:py-3"
              >
                {invitation.ctaText}
              </a>
            </div>
          </motion.div>

          {/* Desktop Right: Radha–Krishna */}
          <motion.figure
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex lg:justify-center"
          >
            <img
              src="/images/radha-krishna-hero.webp"
              alt="Fine-art devotional illustration of Radha and Krishna standing together with flute and lotus"
              width={896}
              height={1200}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-auto max-h-[540px] w-full max-w-[380px] object-contain object-center mix-blend-multiply xl:max-h-[610px] xl:max-w-[420px]"
            />
          </motion.figure>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#couple"
        aria-label="Scroll down to couple introduction"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[0.65rem] uppercase tracking-[0.26em] text-muted transition-colors hover:text-wine sm:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-gold-muted" aria-hidden="true" />
      </a>
    </section>
  );
}
