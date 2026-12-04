/**
 * Datenlader für alle Inhalte aus Tina.
 *
 * Alles, was im Admin visuell bearbeitbar sein soll, läuft über
 * `requestWithMetadata()`. Listen (Termine, Fotoalben, Angebotsübersicht)
 * werden direkt geladen.
 */
import { requestWithMetadata } from '@tinacms/astro';

import client from '../../tina/__generated__/client';
import type {
  AngebotQuery,
  EinstellungenQuery,
  FotoalbumQuery,
  SeiteQuery,
  TerminQuery,
} from '../../tina/__generated__/types';

export type Seite = SeiteQuery['seite'];
export type Angebot = AngebotQuery['angebot'];
export type Termin = TerminQuery['termin'];
export type Fotoalbum = FotoalbumQuery['fotoalbum'];
export type Einstellungen = EinstellungenQuery['einstellungen'];

export const getEinstellungen = () =>
  requestWithMetadata(client.queries.einstellungen({ relativePath: 'einstellungen.json' }));

export const getSeite = (slug: string) =>
  requestWithMetadata(client.queries.seite({ relativePath: `${slug}.md` }), {
    priority: 'primary',
  });

export const getAngebot = (slug: string) =>
  requestWithMetadata(client.queries.angebot({ relativePath: `${slug}.md` }), {
    priority: 'primary',
  });

/** Kanten einer Tina-Verbindung in eine einfache Liste umwandeln. */
function knoten<T>(
  edges: ReadonlyArray<{ node?: T | null } | null> | null | undefined,
): NonNullable<T>[] {
  return (edges ?? []).flatMap((edge) => (edge?.node ? [edge.node as NonNullable<T>] : []));
}

/** Alle Angebote, die nicht versteckt sind, nach „Reihenfolge“ sortiert. */
export async function getAngebote(): Promise<Angebot[]> {
  const res = await client.queries.angebotConnection({ first: 100 });
  return knoten<Angebot>(res.data.angebotConnection.edges)
    .filter((a) => a.status !== 'versteckt')
    .sort((a, b) => (a.reihenfolge ?? 999) - (b.reihenfolge ?? 999));
}

/**
 * Kommende Termine, aufsteigend nach Datum. Vergangene Termine fallen
 * automatisch weg (Stichtag ist der Zeitpunkt des Builds).
 */
export async function getKommendeTermine(): Promise<Termin[]> {
  const res = await client.queries.terminConnection({ first: 200 });
  const heute = new Date();
  heute.setHours(0, 0, 0, 0);
  return knoten<Termin>(res.data.terminConnection.edges)
    .filter((t) => new Date(t.datum) >= heute)
    .sort((a, b) => new Date(a.datum).getTime() - new Date(b.datum).getTime());
}

/** Fotoalben, neueste zuerst. */
export async function getFotoalben(): Promise<Fotoalbum[]> {
  const res = await client.queries.fotoalbumConnection({ first: 100 });
  return knoten<Fotoalbum>(res.data.fotoalbumConnection.edges).sort(
    (a, b) => new Date(b.datum ?? 0).getTime() - new Date(a.datum ?? 0).getTime(),
  );
}
