/**
 * Bis zum Livegang darf Google die Seite nicht aufnehmen.
 * Zum Livegang auf Cloudflare die Variable PUBLIC_LIVE=true setzen.
 */
export const istLive = import.meta.env.PUBLIC_LIVE === 'true';

export const navigation = [
  { href: '/', label: 'Start' },
  { href: '/angebote', label: 'Angebote' },
  { href: '/termine', label: 'Termine' },
  { href: '/fotos', label: 'Fotos' },
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/anfahrt', label: 'Anfahrt' },
  { href: '/kontakt', label: 'Kontakt' },
] as const;
