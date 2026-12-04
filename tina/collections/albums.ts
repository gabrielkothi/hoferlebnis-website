import type { Collection } from 'tinacms';

import { saveHint } from './fields';

export const albums: Collection = {
  name: 'album',
  label: 'Fotoalben',
  path: 'content/albums',
  format: 'json',
  ui: {
    router: () => '/fotos',
  },
  fields: [
    {
      type: 'string',
      name: 'title',
      label: 'Name des Albums',
      isTitle: true,
      required: true,
      description: saveHint,
    },
    {
      type: 'datetime',
      name: 'date',
      label: 'Datum',
      description: 'Neuere Alben stehen weiter oben.',
      ui: { dateFormat: 'DD.MM.YYYY' },
    },
    {
      type: 'object',
      name: 'images',
      label: 'Bilder',
      list: true,
      description: 'Bilder per Ziehen mit der Maus sortieren.',
      ui: {
        itemProps: (item) => ({ label: item?.alt || 'Neues Bild' }),
      },
      fields: [
        { type: 'image', name: 'src', label: 'Bild', required: true },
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
