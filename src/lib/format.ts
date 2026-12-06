const locale = 'de-AT';
const timeZone = 'Europe/Vienna';

/** e.g. „Dienstag, 23. März 2027“ */
export const formatDateLong = (iso: string) =>
  new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone,
  }).format(new Date(iso));

/** e.g. „14:00“ */
export const formatTime = (iso: string) =>
  new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone }).format(
    new Date(iso),
  );

/** Day of month, e.g. „23“ */
export const formatDay = (iso: string) =>
  new Intl.DateTimeFormat(locale, { day: 'numeric', timeZone }).format(new Date(iso));

/** Short month in capitals, e.g. „MÄR“ */
export const formatMonthShort = (iso: string) =>
  new Intl.DateTimeFormat(locale, { month: 'short', timeZone })
    .format(new Date(iso))
    .replace('.', '')
    .toUpperCase();

/** Month and year, e.g. „März 2027“ (events without a fixed date). */
export const formatMonthYear = (iso: string) =>
  new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone }).format(
    new Date(iso),
  );

/** Phone number for display: non-breaking spaces, so the number never wraps across lines. */
export const formatPhone = (number: string) => number.replace(/ /g, '\u00a0');

/** `tel:` link for a phone number (digits and + only). */
export const phoneHref = (number: string) => `tel:${number.replace(/[^\d+]/g, '')}`;
