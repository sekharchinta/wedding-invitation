import { motion } from 'framer-motion';
import { SectionHeading } from '../components/SectionHeading';
import { VenueDetails } from '../components/VenueDetails';

export function VenueSection() {
  return (
    <section
      id="venue"
      aria-label="Wedding Venue"
      className="scroll-mt-16 bg-ivory py-16 sm:py-24 lg:scroll-mt-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Location"
          heading="The Venue"
          subtitle="We look forward to welcoming you and sharing in the warmth of the celebration."
        />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <VenueDetails />
          </motion.div>

          {/* Editorial Botanical Archway Illustration (non-religious) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center rounded-2xl border border-gold/25 bg-beige/35 p-8 text-center lg:col-span-5"
          >
            <svg
              viewBox="0 0 220 260"
              fill="none"
              aria-hidden="true"
              className="h-auto w-full max-w-[210px] text-gold-muted"
            >
              {/* Scalloped editorial courtyard archway */}
              <path
                d="M32 232V110C32 62 66 28 110 28C154 28 188 62 188 110V232"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M48 232V114C48 75 75 44 110 44C145 44 172 75 172 114V232"
                stroke="#742F35"
                strokeWidth="1.1"
                strokeOpacity="0.55"
              />
              {/* Botanical foliage inside archway */}
              <path
                d="M110 218V96"
                stroke="#89917D"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
              <path
                d="M110 120C95 114 86 104 85 90C98 94 106 104 110 120Z"
                stroke="#89917D"
                strokeWidth="1.25"
              />
              <path
                d="M110 120C125 114 134 104 135 90C122 94 114 104 110 120Z"
                stroke="#89917D"
                strokeWidth="1.25"
              />
              <path
                d="M110 152C92 146 81 134 80 118C95 122 105 134 110 152Z"
                stroke="#89917D"
                strokeWidth="1.25"
              />
              <path
                d="M110 152C128 146 139 134 140 118C125 122 115 134 110 152Z"
                stroke="#89917D"
                strokeWidth="1.25"
              />
              <path
                d="M110 184C96 179 88 170 87 157C98 160 106 169 110 184Z"
                stroke="#D3B17B"
                strokeWidth="1.2"
              />
              <path
                d="M110 184C124 179 132 170 133 157C122 160 114 169 110 184Z"
                stroke="#D3B17B"
                strokeWidth="1.2"
              />
              <path
                d="M20 232H200"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
            <p className="mt-5 font-serif text-xl italic text-wine">
              Hospitality &amp; Warmth
            </p>
            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-muted">
              Join our families at Antarvedi, Pallavapalem for an evening of blessings, dinner, and celebration.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
