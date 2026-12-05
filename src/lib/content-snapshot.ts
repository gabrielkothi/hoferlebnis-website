/**
 * Build-time copy of the editable content for the visual-editing route.
 *
 * Tina Cloud rejects content queries from the Cloudflare Worker at request time
 * (HTTP 403), while the same queries work during the build. The `content-snapshot`
 * integration therefore runs them once at build time and writes the results to
 * `snapshotPath`. The /tina-island route reads them from there.
 *
 * Shared by the integration (Node) and the Worker, so no Node or Vite specific APIs here.
 */
export const snapshotPath = 'src/generated/content-snapshot.json';

/** What `client.queries.*()` returns and `requestWithMetadata()` expects. */
export interface QueryResult {
  data: unknown;
  query: string;
  variables: Record<string, unknown>;
}

/** Single documents, plus `<list>/all` for the offer, event and album lists. */
export type SnapshotCollection = 'page' | 'offer' | 'settings' | 'offers' | 'events' | 'albums';

/** Key per document, e.g. `page/ueber-uns.md`. */
export const snapshotKey = (collection: SnapshotCollection, relativePath: string) =>
  `${collection}/${relativePath}`;

export type ContentSnapshot = Record<string, QueryResult>;
