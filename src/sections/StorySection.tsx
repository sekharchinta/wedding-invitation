import { motion } from 'framer-motion';
import { weddingConfig } from '../data/weddingConfig';
import { SectionHeading } from '../components/SectionHeading';

export function StorySection() {
  const { story } = weddingConfig;

  if (!story.enabled) {
    return null;
  }

  return (
    <section
      id="story"
      aria-label="Our Story"
      className="scroll-mt-16 border-y border-gold/20 bg-beige/45 py-16 sm:py-24 lg:scroll-mt-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow={story.eyebrow}
          heading={story.heading}
          subtitle={story.introduction}
        />

        {/* Delicate abstract botanical line accent */}
        <div className="mt-8 flex justify-center" aria-hidden="true">
          <svg
            viewBox="0 0 180 28"
            fill="none"
            className="h-7 w-44 text-sage"
          >
            <path
              d="M10 14C45 14 68 14 90 14C112 14 135 14 170 14"
              stroke="#D3B17B"
              strokeWidth="1"
              strokeOpacity="0.6"
            />
            <path
              d="M90 14C86 8 79 6 73 9C78 13 84 14 90 14Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M90 14C94 8 101 6 107 9C102 13 96 14 90 14Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M90 14C86 20 79 22 73 19C78 15 84 14 90 14Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path
              d="M90 14C94 20 101 22 107 19C102 15 96 14 90 14Z"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {story.milestones.map((milestone, index) => (
            <motion.li
              key={milestone.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative rounded-2xl border border-gold/25 bg-ivory/90 p-7 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="text-[0.7rem] font-medium uppercase tracking-[0.24em] text-gold-muted">
                  {milestone.label}
                </span>
                <span className="font-serif text-lg text-gold/75" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-medium text-wine">
                {milestone.title}
              </h3>
              <div className="my-4 h-px w-10 bg-gold/50" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                {milestone.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
