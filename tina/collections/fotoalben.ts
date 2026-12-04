import type { Collection } from 'tinacms';

import { speicherHinweis } from './felder';

export const Fotoalben: Collection = {
  name: 'fotoalbum',
  label: 'Fotoalben',
  path: 'content/fotoalben',
  format: 'json',
  ui: {
    router: () => '/fotos',
  },
  fields: [
    {
      type: 'string',
      name: 'titel',
      label: 'Name des Albums',
      isTitle: true,
      required: true,
      description: speicherHinweis,
    },
    {
      type: 'datetime',
      name: 'datum',
      label: 'Datum',
      description: 'Neuere Alben stehen weiter oben.',
      ui: { dateFormat: 'DD.MM.YYYY' },
    },
    {
      type: 'object',
      name: 'bilder',
      label: 'Bilder',
      list: true,
      description: 'Bilder per Ziehen mit der Maus sortieren.',
      ui: {
        itemProps: (item) => ({ label: item?.alt || 'Neues Bild' }),
      },
      fields: [
        { type: 'image', name: 'src', label: 'Bild' },
        {
          type: 'string',
          name: 'alt',
          label: 'Bildbeschreibung',
          description: 'Kurz beschreiben, was auf dem Bild zu sehen ist.',
          required: true,
        },
      ],
    },
  ],
};
