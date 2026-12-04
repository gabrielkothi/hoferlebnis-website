const zeitzone = 'Europe/Vienna';

/** z. B. „Dienstag, 23. März 2027“ */
export const datumLang = (iso: string) =>
  new Intl.DateTimeFormat('de-AT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: zeitzone,
  }).format(new Date(iso));

/** z. B. „14:00“ */
export const uhrzeit = (iso: string) =>
  new Intl.DateTimeFormat('de-AT', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: zeitzone,
  }).format(new Date(iso));

/** Telefonnummer für tel:-Links (nur Ziffern und +). */
export const telLink = (nummer: string) => `tel:${nummer.replace(/[^\d+]/g, '')}`;
