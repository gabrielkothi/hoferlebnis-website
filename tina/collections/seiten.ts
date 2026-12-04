import type { Collection } from 'tinacms';

import { bildFeld, seoBeschreibung, speicherHinweis } from './felder';

/** Feste Seiten: Startseite, Über uns, Anfahrt, Kontakt, Impressum, Datenschutz. */
export const Seiten: Collection = {
  name: 'seite',
  label: 'Seiten',
  path: 'content/seiten',
  format: 'md',
  ui: {
    // Feste Seiten dürfen nicht gelöscht oder neu angelegt werden.
    allowedActions: { create: false, delete: false },
    router: ({ document }) =>
      document._sys.filename === 'startseite' ? '/' : `/${document._sys.filename}`,
  },
  fields: [
    {
      type: 'string',
      name: 'titel',
      label: 'Überschrift',
      isTitle: true,
      required: true,
      description: speicherHinweis,
    },
    {
      type: 'string',
      name: 'untertitel',
      label: 'Untertitel',
      description: 'Kurzer Satz unter der Überschrift (optional).',
    },
    bildFeld('titelbild', 'Großes Bild oben', 'Wird oben auf der Seite groß angezeigt (optional).'),
    {
      type: 'rich-text',
      name: 'body',
      label: 'Text',
      isBody: true,
    },
    seoBeschreibung,
  ],
};
