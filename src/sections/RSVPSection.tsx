import { weddingConfig } from '../data/weddingConfig';
import { RSVPForm } from '../components/RSVPForm';
import { SectionHeading } from '../components/SectionHeading';

export function RSVPSection() {
  if (!weddingConfig.rsvp.enabled) {
    return null;
  }

  return (
    <section
      id="rsvp"
      aria-label="RSVP"
      className="border-t border-gold/20 bg-beige/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Kindly Reply"
          heading="RSVP"
          subtitle={weddingConfig.rsvp.deadline}
        />

        <div className="mt-12">
          <RSVPForm />
        </div>
      </div>
    </section>
  );
}
