import { weddingConfig } from '../data/weddingConfig';
import { EventCard } from '../components/EventCard';
import { SectionHeading } from '../components/SectionHeading';

export function EventsSection() {
  const count = weddingConfig.events.length;
  const gridClass =
    count <= 2
      ? 'mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2'
      : count === 3
        ? 'mt-12 grid grid-cols-1 gap-6 md:grid-cols-3'
        : 'mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4';

  return (
    <section
      id="events"
      aria-label="Wedding Events"
      className="scroll-mt-16 bg-ivory py-16 sm:py-24 lg:scroll-mt-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Celebrations"
          heading="Wedding Schedule"
          subtitle="We joyfully invite you to join our families for dinner and the auspicious Sumuhurtham ceremony."
        />

        <div className={gridClass}>
          {weddingConfig.events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
