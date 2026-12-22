export const EVENTBRITE_URL =
  'https://www.eventbrite.ca/e/ottawa-black-mental-health-week-2027-tickets-2004591954498';

const VENUE_QUERY = 'Ottawa Conference and Event Centre, 200 Coventry Rd, Ottawa, ON K1K 4S3';

export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(VENUE_QUERY)}&output=embed`;

export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(VENUE_QUERY)}`;
