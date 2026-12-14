/**
 * schema.org data (JSON-LD) for the farm and its events.
 * Validate with https://validator.schema.org or Google's Rich Results Test.
 */
import type { Event, Settings } from './content';
import { richTextToPlain } from './rich-text';

const timeZone = 'Europe/Vienna';

function postalAddress(settings: Settings) {
  const contact = settings.contact;
  if (!contact) return undefined;
  return {
    '@type': 'PostalAddress',
    streetAddress: contact.street,
    postalCode: contact.postalCode,
    addressLocality: contact.city,
    addressRegion: 'Oberösterreich',
    addressCountry: 'AT',
  };
}

/** The farm as a local business (home page). */
export function localBusiness(settings: Settings, site: URL, image?: string | null) {
  const contact = settings.contact;
  const location = settings.location;
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': new URL('/#hof', site).href,
    name: settings.name,
    description: settings.tagline ?? undefined,
    url: site.href,
    logo: settings.logo ? new URL(settings.logo, site).href : undefined,
    image: image ? new URL(image, site).href : undefined,
    telephone: contact?.phone ?? undefined,
    email: contact?.email ?? undefined,
    address: postalAddress(settings),
    geo:
      location?.latitude && location?.longitude
        ? { '@type': 'GeoCoordinates', latitude: location.latitude, longitude: location.longitude }
        : undefined,
    sameAs: settings.facebook ? [settings.facebook] : undefined,
  };
}

/** UTC offset of Vienna on a given day, e.g. "+01:00" or "+02:00". */
function viennaOffset(date: Date): string {
  const name = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'longOffset' })
    .formatToParts(date)
    .find((part) => part.type === 'timeZoneName')?.value;
  const match = name?.match(/GMT([+-]\d{2}:\d{2})/);
  return match?.[1] ?? '+01:00';
}

/** End of an event as ISO date-time: the event's day in Vienna plus `endTime` (HH:mm). */
function endDate(event: Event): string | undefined {
  if (!event.endTime) return undefined;
  const start = new Date(event.date);
  const day = new Intl.DateTimeFormat('en-CA', { timeZone }).format(start);
  const [hours, minutes] = event.endTime.split(':');
  return `${day}T${hours.padStart(2, '0')}:${minutes}:00${viennaOffset(start)}`;
}

/** The event's own image, otherwise the site's share image. */
function eventImage(event: Event, settings: Settings, site: URL): string[] | undefined {
  const src = event.image?.src ?? settings.shareImage;
  return src ? [new URL(src, site).href] : undefined;
}

/**
 * One schema.org Event per upcoming event (events page). Events without a fixed date
 * are left out: their date is only a placeholder and must not be published as fact.
 */
export function events(list: Event[], settings: Settings, site: URL) {
  return list
    .filter((event) => !event.dateTentative)
    .map((event) => ({
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: event.title,
      startDate: event.date,
      endDate: endDate(event),
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: event.location || settings.name,
        address: postalAddress(settings),
      },
      description: richTextToPlain(event.body) || undefined,
      image: eventImage(event, settings, site),
      organizer: { '@type': 'Organization', name: settings.name, url: site.href },
      url: new URL('/termine/', site).href,
    }));
}
