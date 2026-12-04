/**
 * robots.txt: blocks everything until launch (PUBLIC_LIVE=true), then allows
 * everything except the admin and points to the sitemap.
 */
import type { APIRoute } from 'astro';

import { isLive } from '../lib/site';

export const GET: APIRoute = ({ site }) => {
  const body = isLive
    ? ['User-agent: *', 'Disallow: /admin/', '', `Sitemap: ${new URL('/sitemap-index.xml', site)}`]
    : ['User-agent: *', 'Disallow: /'];
  return new Response(`${body.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
