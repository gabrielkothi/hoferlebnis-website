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
        // Checked here instead of `required` on the sub-fields: Tina does not stop
        // saving empty list entries, and a non-nullable `src` would then break the
        // whole album query (build and admin). Entries without a file are skipped.
        validate: (images: Array<{ src?: string; alt?: string } | null> | undefined) => {
          if (images?.some((image) => !image?.src)) {
            return 'Ein Eintrag hat noch kein Bild. Bitte ein Bild auswählen oder den Eintrag löschen.';
          }
          if (images?.some((image) => image?.src && !image.alt)) {
            return 'Bitte bei jedem Bild eine kurze Bildbeschreibung eingeben.';
          }
          return undefined;
        },
      },
      fields: [
        { type: 'image', name: 'src', label: 'Bild' },
        {
          type: 'string',
          name: 'alt',
          label: 'Bildbeschreibung',
          description: 'Kurz beschreiben, was auf dem Bild zu sehen ist.',
        },
      ],
    },
  ],
};
