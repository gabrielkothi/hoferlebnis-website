/**
 * Editable regions ("islands") for visual editing in the admin.
 *
 * Each entry maps /tina-island/<name> to a loader, component and outer element.
 * A page must wrap the same region in <TinaIsland name="…" wrapper={islands.<name>.wrapper}>.
 */
import type { IslandRegistry } from '@tinacms/astro/experimental';
import { tinaField } from '@tinacms/astro/tina-field';

import AboutTeaser from '../components/AboutTeaser.astro';
import AlbumList from '../components/AlbumList.astro';
import EventList from '../components/EventList.astro';
import Footer from '../components/Footer.astro';
import OfferList from '../components/OfferList.astro';
import PageHero from '../components/PageHero.astro';
import Header from '../components/Header.astro';
import OfferContent from '../components/OfferContent.astro';
import PageContent from '../components/PageContent.astro';
import {
  type Event,
  getAlbumConnection,
  getEventConnection,
  getOffer,
  getOfferConnection,
  getPage,
  getSettings,
  type Page,
  sortAlbums,
  upcomingEvents,
  visibleOffers,
} from './content';
import { isTone, type Tone } from './site';

type QueryData<K extends string> = { data?: Record<K, unknown> };

/** Props of <PageHero> from a page document, with markers for the visual editor. */
export function pageHeroProps(page: Page | undefined, tone: Tone) {
  return {
    title: page?.title ?? '',
    lead: page?.subtitle ?? undefined,
    tone,
    titleField: page ? tinaField(page, 'title') : undefined,
    leadField: page ? tinaField(page, 'subtitle') : undefined,
  };
}

/** Where an event list is shown: the next two on the home page, or all on /termine. */
export type EventListVariant = 'home' | 'page';

/** Props of <EventList> per variant, shared by the pages and the island route. */
export function eventListProps(events: Event[], variant: EventListVariant) {
  return variant === 'home'
    ? { events: events.slice(0, 2), compact: true, headingLevel: 'h3' as const }
    : { events, emptyClass: 'rounded-card bg-white p-6' };
}

export const islands = {
  page: {
    fetch: (_request, params) => getPage(params.get('slug') ?? 'startseite'),
    component: PageContent,
    wrapper: { tag: 'div' },
    propsFromData: (data) => ({ data: (data as QueryData<'page'>).data?.page }),
  },
  offer: {
    fetch: (_request, params) => getOffer(params.get('slug') ?? ''),
    component: OfferContent,
    wrapper: { tag: 'article' },
    propsFromData: (data) => ({ data: (data as QueryData<'offer'>).data?.offer }),
  },
  header: {
    fetch: () => getSettings(),
    component: Header,
    wrapper: { tag: 'header' },
    propsFromData: (data, params) => ({
      data: (data as QueryData<'settings'>).data?.settings,
      path: params.get('path') ?? '/',
    }),
  },
  footer: {
    fetch: () => getSettings(),
    component: Footer,
    wrapper: { tag: 'footer', className: 'bg-ink text-mist' },
    propsFromData: (data) => ({ data: (data as QueryData<'settings'>).data?.settings }),
  },
  aboutTeaser: {
    fetch: () => getPage('ueber-uns'),
    component: AboutTeaser,
    wrapper: { tag: 'div', className: 'flex flex-col gap-4' },
    propsFromData: (data) => ({ data: (data as QueryData<'page'>).data?.page as Page | undefined }),
  },
  pageHero: {
    fetch: (_request, params) => getPage(params.get('slug') ?? ''),
    component: PageHero,
    wrapper: { tag: 'div' },
    propsFromData: (data, params) => {
      const tone = params.get('tone');
      return pageHeroProps(
        (data as QueryData<'page'>).data?.page as Page | undefined,
        isTone(tone) ? tone : 'sky',
      );
    },
  },
  offers: {
    fetch: () => getOfferConnection(),
    component: OfferList,
    wrapper: { tag: 'div', className: 'flex flex-col gap-8' },
    propsFromData: (data, params) => ({
      offers: visibleOffers((data as { data?: Parameters<typeof visibleOffers>[0] }).data),
      variant: params.get('variant') === 'home' ? 'home' : 'page',
    }),
  },
  events: {
    fetch: () => getEventConnection(),
    component: EventList,
    wrapper: { tag: 'div', className: 'flex flex-col gap-4' },
    propsFromData: (data, params) =>
      eventListProps(
        upcomingEvents((data as { data?: Parameters<typeof upcomingEvents>[0] }).data),
        params.get('variant') === 'home' ? 'home' : 'page',
      ),
  },
  albums: {
    fetch: () => getAlbumConnection(),
    component: AlbumList,
    wrapper: { tag: 'div', className: 'flex flex-col gap-12' },
    propsFromData: (data) => ({
      albums: sortAlbums((data as { data?: Parameters<typeof sortAlbums>[0] }).data),
    }),
  },
} satisfies IslandRegistry;
