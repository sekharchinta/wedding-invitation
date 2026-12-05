import { Calendar, Compass, ExternalLink, MapPin } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';

export function VenueDetails() {
  const { venue } = weddingConfig;

  const hasExplicitMap = Boolean(venue.mapsUrl && venue.mapsUrl.trim().length > 0);
  const queryAddress = [venue.name, venue.address, venue.cityStateCountry]
    .filter(Boolean)
    .join(', ');

  const mapHref = hasExplicitMap
    ? venue.mapsUrl
    : !venue.isPlaceholder && queryAddress
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(queryAddress)}`
      : '';

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-gold/30 bg-ivory p-7 shadow-[0_10px_32px_-20px_rgba(73,59,50,0.18)] sm:p-10">
      <div>
        <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gold/35 bg-beige/45 px-3.5 py-1 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-wine sm:text-xs sm:tracking-[0.2em]">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Ceremony Venue</span>
        </div>

        <h3 className="mt-5 font-serif text-3xl font-medium text-wine sm:text-4xl">
          {venue.name}
        </h3>

        <div className="my-6 h-px w-16 bg-gold/60" aria-hidden="true" />

        <dl className="space-y-4 text-base text-body">
          <div className="flex items-start gap-3">
            <MapPin
              className="mt-1 h-4 w-4 shrink-0 text-gold-muted"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div>
              <dt className="sr-only">Address</dt>
              <dd className="leading-relaxed">
                {venue.address}
                {venue.cityStateCountry && (
                  <span className="block text-muted">{venue.cityStateCountry}</span>
                )}
              </dd>
            </div>
          </div>

          {venue.landmark && (
            <div className="flex items-start gap-3">
              <Compass
                className="mt-1 h-4 w-4 shrink-0 text-gold-muted"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <dt className="sr-only">Landmark</dt>
                <dd className="text-sm text-muted">{venue.landmark}</dd>
              </div>
            </div>
          )}

          {venue.dateTimeSummary && (
            <div className="flex items-start gap-3">
              <Calendar
                className="mt-1 h-4 w-4 shrink-0 text-gold-muted"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <div>
                <dt className="sr-only">Date and time</dt>
                <dd className="text-sm font-medium text-body">
                  {venue.dateTimeSummary}
                </dd>
              </div>
            </div>
          )}
        </dl>
      </div>

      <div className="mt-8 border-t border-gold/25 pt-6">
        {mapHref ? (
          <a
            href={mapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-wine px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-wine-dark sm:w-auto"
          >
            <span>Get Directions</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        ) : (
          <div className="space-y-2.5">
            <button
              type="button"
              disabled
              className="inline-flex min-h-[48px] w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-gold/45 bg-beige/55 px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-muted sm:w-auto"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              <span>Map Link Pending Confirmation</span>
            </button>
            <p className="text-xs text-muted">
              Update <code className="rounded bg-beige/70 px-1.5 py-0.5 text-body">venue.mapsUrl</code> or{' '}
              <code className="rounded bg-beige/70 px-1.5 py-0.5 text-body">venue.isPlaceholder</code> in{' '}
              <code className="rounded bg-beige/70 px-1.5 py-0.5 text-body">weddingConfig.ts</code> to enable Google Maps directions.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
