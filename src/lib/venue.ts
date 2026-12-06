import { weddingConfig } from '../data/weddingConfig';

export function getVenueDirectionsUrl(): string {
  const { venue } = weddingConfig;

  if (venue.mapsUrl && venue.mapsUrl.trim().length > 0) {
    return venue.mapsUrl.trim();
  }

  const queryAddress = [venue.name, venue.address, venue.cityStateCountry]
    .filter(Boolean)
    .join(', ');

  if (!venue.isPlaceholder && queryAddress) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(queryAddress)}`;
  }

  return '';
}
