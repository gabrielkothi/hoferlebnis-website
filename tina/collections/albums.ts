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
      description:
        'Mit ➕ ein Bild hinzufügen, dann auf den Eintrag klicken und Bild und Beschreibung wählen. Per Ziehen mit der Maus sortieren.',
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
          ui: {
            // Only required once a file is chosen: an invalid form blocks opening list
            // entries in the admin, so a fresh, empty entry must stay valid.
            validate: (value, values, meta) => {
              const index = /images\.(\d+)\.alt$/.exec(String(meta?.name ?? ''))?.[1];
              const images = (values as { images?: Array<{ src?: string } | null> } | undefined)
                ?.images;
              const image = index === undefined ? undefined : images?.[Number(index)];
              if (image?.src && !value) return 'Bitte eine kurze Bildbeschreibung eingeben.';
              return undefined;
            },
          },
        },
      ],
    },
  ],
};
