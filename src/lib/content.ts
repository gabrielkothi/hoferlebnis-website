/**
 * Content loaders for all Tina collections.
 *
 * Everything that should be editable in the admin's visual editor goes through
 * `requestWithMetadata()`. Lists (offers overview, events, albums) are loaded directly.
 */
import { requestWithMetadata } from '@tinacms/astro';

import client from '../../tina/__generated__/client';
import type {
  AlbumQuery,
  EventQuery,
  OfferQuery,
  PageQuery,
  SettingsQuery,
} from '../../tina/__generated__/types';

export type Page = PageQuery['page'];
export type Offer = OfferQuery['offer'];
export type Event = EventQuery['event'];
export type Album = AlbumQuery['album'];
export type Settings = SettingsQuery['settings'];

/**
 * Logs the actual error message of a failed Tina query before passing the error on.
 * `requestWithMetadata()` swallows errors and only logs a stack trace, which hides
 * the reason (e.g. the HTTP status from Tina Cloud) in the Cloudflare logs.
 */
function logFailure<T>(query: Promise<T>): Promise<T> {
  return query.catch((error: unknown) => {
    console.error('[content] Tina query failed:', error instanceof Error ? error.message : error);
    throw error;
  });
}

export const getSettings = () =>
  requestWithMetadata(logFailure(client.queries.settings({ relativePath: 'settings.json' })));

export const getPage = (slug: string) =>
  requestWithMetadata(logFailure(client.queries.page({ relativePath: `${slug}.md` })), {
    priority: 'primary',
  });

export const getOffer = (slug: string) =>
  requestWithMetadata(logFailure(client.queries.offer({ relativePath: `${slug}.md` })), {
    priority: 'primary',
  });

/** Flattens the edges of a Tina connection into a plain list. */
function toNodes<T>(
  edges: ReadonlyArray<{ node?: T | null } | null> | null | undefined,
): NonNullable<T>[] {
  return (edges ?? []).flatMap((edge) => (edge?.node ? [edge.node as NonNullable<T>] : []));
}

/** All offers that are not hidden, sorted by their `order` field. */
export async function getOffers(): Promise<Offer[]> {
  const result = await client.queries.offerConnection({ first: 100 });
  return toNodes<Offer>(result.data.offerConnection.edges)
    .filter((offer) => offer.status !== 'hidden')
    .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER));
}

/** Calendar day in Vienna as YYYY-MM-DD (the en-CA locale uses this format). */
const viennaDay = (date: Date) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Vienna' }).format(date);

/**
 * Upcoming events, earliest first. Events of today are still shown, past events
 * drop out automatically (relative to the time of the build).
 */
export async function getUpcomingEvents(): Promise<Event[]> {
  const result = await client.queries.eventConnection({ first: 200 });
  const today = viennaDay(new Date());
  return toNodes<Event>(result.data.eventConnection.edges)
    .filter((event) => viennaDay(new Date(event.date)) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

/** Photo albums, newest first. */
export async function getAlbums(): Promise<Album[]> {
  const result = await client.queries.albumConnection({ first: 100 });
  return toNodes<Album>(result.data.albumConnection.edges).sort(
    (a, b) => new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime(),
  );
}
