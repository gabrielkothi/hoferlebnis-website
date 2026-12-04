/**
 * Bearbeitbare Bereiche („Inseln“) für das visuelle Bearbeiten im Admin.
 *
 * Jeder Eintrag verbindet einen Namen unter /tina-island/<name> mit
 * Datenlader, Komponente und äußerem HTML-Element. Die Seite muss denselben
 * Bereich in <TinaIsland name="…" wrapper={islands.<name>.wrapper}> einpacken.
 */
import type { IslandRegistry } from '@tinacms/astro/experimental';

import AngebotInhalt from '../components/AngebotInhalt.astro';
import Fusszeile from '../components/Fusszeile.astro';
import Kopfzeile from '../components/Kopfzeile.astro';
import SeiteInhalt from '../components/SeiteInhalt.astro';
import { getAngebot, getEinstellungen, getSeite } from './data';

type Daten<K extends string> = { data?: Record<K, unknown> };

export const islands = {
  seite: {
    fetch: (_request, params) => getSeite(params.get('slug') ?? 'startseite'),
    component: SeiteInhalt,
    wrapper: { tag: 'div' },
    propsFromData: (data) => ({ data: (data as Daten<'seite'>).data?.seite }),
  },
  angebot: {
    fetch: (_request, params) => getAngebot(params.get('slug') ?? ''),
    component: AngebotInhalt,
    wrapper: { tag: 'article' },
    propsFromData: (data) => ({ data: (data as Daten<'angebot'>).data?.angebot }),
  },
  kopfzeile: {
    fetch: () => getEinstellungen(),
    component: Kopfzeile,
    wrapper: { tag: 'header', className: 'border-b border-hof-100 bg-white' },
    propsFromData: (data, params) => ({
      data: (data as Daten<'einstellungen'>).data?.einstellungen,
      pfad: params.get('pfad') ?? '/',
    }),
  },
  fusszeile: {
    fetch: () => getEinstellungen(),
    component: Fusszeile,
    wrapper: { tag: 'footer', className: 'mt-16 bg-hof-900 text-hof-50' },
    propsFromData: (data) => ({ data: (data as Daten<'einstellungen'>).data?.einstellungen }),
  },
} satisfies IslandRegistry;
