/**
 * Editable regions ("islands") for visual editing in the admin.
 *
 * Each entry maps /tina-island/<name> to a loader, component and outer element.
 * A page must wrap the same region in <TinaIsland name="…" wrapper={islands.<name>.wrapper}>.
 */
import type { IslandRegistry } from '@tinacms/astro/experimental';

import Footer from '../components/Footer.astro';
import Header from '../components/Header.astro';
import OfferContent from '../components/OfferContent.astro';
import PageContent from '../components/PageContent.astro';
import { getOffer, getPage, getSettings } from './content';

type QueryData<K extends string> = { data?: Record<K, unknown> };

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
} satisfies IslandRegistry;
