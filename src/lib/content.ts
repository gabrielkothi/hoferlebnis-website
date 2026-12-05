/**
 * Content loaders for all Tina collections.
 *
 * Everything that should be editable in the admin's visual editor goes through
 * `loadEditable()` and `requestWithMetadata()`. Lists (offers overview, events, albums)
 * are loaded directly.
 */
import { requestWithMetadata } from '@tinacms/astro';

import client from '../../tina/__generated__/client';
import { type ContentSnapshot, type SnapshotCollection, snapshotKey } from './content-snapshot';
import type {
  AlbumConnectionQuery,
  AlbumQuery,
  EventConnectionQuery,
  EventQuery,
  OfferConnectionQuery,
  OfferQuery,
  PageQuery,
  SettingsQuery,
} from '../../tina/__generated__/types';

export type Page = PageQuery['page'];
export type Offer = OfferQuery['offer'];
export type Event = EventQuery['event'];
export type Album = AlbumQuery['album'];
export type Settings = SettingsQuery['settings'];

const snapshots = import.meta.glob<ContentSnapshot>('/src/generated/content-snapshot.json', {
  eager: true,
  import: 'default',
});

/**
 * Logs the actual error message of a failed Tina query before passing the error on.
 * `requestWithMetadata()` swallows errors and only logs a stack trace, which hides
 * the reason (e.g. the HTTP status from Tina Cloud) in the Cloudflare logs.
 */
async function logFailure<T>(query: Promise<T>): Promise<T> {
  try {
    return await query;
  } catch (error: unknown) {
    console.error('[content] Tina query failed:', error instanceof Error ? error.message : error);
    throw error;
  }
}

/**
 * Loads an editable document with metadata for the visual editor.
 * Production builds (prerendering and the /tina-island route in the Worker) read the
 * build-time snapshot, see lib/content-snapshot.ts. `astro dev` queries Tina directly.
 */
function loadEditable<T>(
  collection: SnapshotCollection,
  relativePath: string,
  query: () => Promise<{ data: T; query: string; variables: Record<string, unknown> }>,
  options?: { priority?: 'primary' },
) {
  const snapshot = import.meta.env.MODE === 'production' ? Object.values(snapshots)[0] : undefined;
  const stored = snapshot?.[snapshotKey(collection, relativePath)] as
    { data: T; query: string; variables: Record<string, unknown> } | undefined;
  return requestWithMetadata<T>(stored ?? logFailure(query()), options);
}

export const getSettings = () =>
  loadEditable('settings', 'settings.json', () =>
    client.queries.settings({ relativePath: 'settings.json' }),
  );

export const getPage = (slug: string) =>
  loadEditable('page', `${slug}.md`, () => client.queries.page({ relativePath: `${slug}.md` }), {
    priority: 'primary',
  });

export const getOffer = (slug: string) =>
  loadEditable('offer', `${slug}.md`, () => client.queries.offer({ relativePath: `${slug}.md` }), {
    priority: 'primary',
  });

/** Flattens the edges of a Tina connection into a plain list. */
function toNodes<T>(
  edges: ReadonlyArray<{ node?: T | null } | null> | null | undefined,
): NonNullable<T>[] {
  return (edges ?? []).flatMap((edge) => (edge?.node ? [edge.node as NonNullable<T>] : []));
}

/** All offers, with metadata for the visual editor (filter with `visibleOffers()`). */
export const getOfferConnection = () =>
  loadEditable('offers', 'all', () => client.queries.offerConnection({ first: 100 }));

/** Offers that are not hidden, in the order set in the admin. */
export function visibleOffers(data: OfferConnectionQuery | undefined): Offer[] {
  return toNodes<Offer>(data?.offerConnection.edges)
    .filter((offer) => offer.status !== 'hidden')
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER));
}

export const getOffers = async () => visibleOffers((await getOfferConnection()).data);

/** Calendar day in Vienna as YYYY-MM-DD (the en-CA locale uses this format). */
const viennaDay = (date: Date) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Vienna' }).format(date);

/** All events, with metadata for the visual editor (filter with `upcomingEvents()`). */
export const getEventConnection = () =>
  loadEditable('events', 'all', () => client.queries.eventConnection({ first: 200 }));

/** All albums, with metadata for the visual editor (sort with `sortAlbums()`). */
export const getAlbumConnection = () =>
  loadEditable('albums', 'all', () => client.queries.albumConnection({ first: 100 }));

/**
 * Upcoming events, earliest first. Events of today are still shown, past events
 * drop out automatically (relative to the time of the build or the editor request).
 */
export function upcomingEvents(data: EventConnectionQuery | undefined): Event[] {
  const today = viennaDay(new Date());
  return toNodes<Event>(data?.eventConnection.edges)
    .filter((event) => viennaDay(new Date(event.date)) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

/** Photo albums, newest first. */
export function sortAlbums(data: AlbumConnectionQuery | undefined): Album[] {
  return toNodes<Album>(data?.albumConnection.edges).sort(
    (a, b) => new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime(),
  );
}

export const getUpcomingEvents = async () => upcomingEvents((await getEventConnection()).data);

export const getAlbums = async () => sortAlbums((await getAlbumConnection()).data);
