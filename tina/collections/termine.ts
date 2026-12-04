import type { Collection } from 'tinacms';

import { bildFeld, speicherHinweis } from './felder';

export const Termine: Collection = {
  name: 'termin',
  label: 'Termine',
  path: 'content/termine',
  format: 'md',
  defaultItem: () => ({ ausgebucht: false }),
  ui: {
    router: () => '/termine',
    filename: {
      // Dateiname aus Datum + Titel, z. B. 2027-03-23-ostertreff
      slugify: (values) => {
        const datum = typeof values?.datum === 'string' ? values.datum.slice(0, 10) : 'termin';
        const titel = String(values?.titel ?? '')
          .toLowerCase()
          .replace(/ä/g, 'ae')
          .replace(/ö/g, 'oe')
          .replace(/ü/g, 'ue')
          .replace(/ß/g, 'ss')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
        return `${datum}-${titel}`;
      },
    },
  },
  fields: [
    {
      type: 'string',
      name: 'titel',
      label: 'Titel',
      isTitle: true,
      required: true,
      description: speicherHinweis,
    },
    {
      type: 'datetime',
      name: 'datum',
      label: 'Datum und Beginn',
      required: true,
      ui: { dateFormat: 'DD.MM.YYYY', timeFormat: 'HH:mm' },
    },
    {
      type: 'string',
      name: 'ende',
      label: 'Ende (Uhrzeit, optional)',
      description: 'z. B. 17:00',
    },
    {
      type: 'string',
      name: 'ort',
      label: 'Ort / Treffpunkt',
      description: 'Leer lassen, wenn es am Hof stattfindet.',
    },
    {
      type: 'boolean',
      name: 'ausgebucht',
      label: 'Ausgebucht',
    },
    bildFeld('bild', 'Bild (optional)'),
    {
      type: 'rich-text',
      name: 'body',
      label: 'Beschreibung',
      isBody: true,
    },
  ],
};
