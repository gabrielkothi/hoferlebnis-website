/**
 * Search engines must not index the site before launch.
 * Set PUBLIC_LIVE=true on Cloudflare when going live.
 */
export const isLive = import.meta.env.PUBLIC_LIVE === 'true';

/** Main navigation. Labels and URLs are German because visitors see them. */
export const navigation = [
  { href: '/', label: 'Start' },
  { href: '/angebote', label: 'Angebote' },
  { href: '/termine', label: 'Termine' },
  { href: '/fotos', label: 'Fotos' },
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/anfahrt', label: 'Anfahrt' },
  { href: '/kontakt', label: 'Kontakt' },
] as const;

/** Background colour band behind the header and page hero. */
export type Tone = 'sky' | 'sun-light' | 'grass-light';

/** Type guard for values from outside (e.g. URL parameters of the island route). */
export const isTone = (value: unknown): value is Tone =>
  value === 'sky' || value === 'sun-light' || value === 'grass-light';

export const toneClass: Record<Tone, string> = {
  sky: 'bg-sky',
  'sun-light': 'bg-sun-light',
  'grass-light': 'bg-grass-light',
};
