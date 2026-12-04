/** Farbiges Band oben auf jeder Seite (hinter Kopfzeile und Seitenkopf). */
export type Band = 'himmel' | 'sonne-hell' | 'gras-hell';

export const bandKlasse: Record<Band, string> = {
  himmel: 'bg-himmel',
  'sonne-hell': 'bg-sonne-hell',
  'gras-hell': 'bg-gras-hell',
};
