import type { Collection } from 'tinacms';

import { descriptionField, imageField, saveHint } from './fields';

/**
 * Fixed pages: home, about, directions, contact, imprint, privacy, and the offers
 * overview (`angebote`, only title, subtitle and description are used there).
 */
export const pages: Collection = {
  name: 'page',
  label: 'Seiten',
  path: 'content/pages',
  format: 'md',
  ui: {
    // Fixed pages cannot be created or deleted from the admin.
    allowedActions: { create: false, delete: false },
    router: ({ document }) =>
      document._sys.filename === 'startseite' ? '/' : `/${document._sys.filename}`,
  },
  fields: [
    {
      type: 'string',
      name: 'title',
      label: 'Überschrift',
      isTitle: true,
      required: true,
      description: saveHint,
    },
    {
      type: 'string',
      name: 'subtitle',
      label: 'Untertitel',
      description: 'Kurzer Satz über bzw. unter der Überschrift (optional).',
    },
    {
      type: 'string',
      name: 'teaser',
      label: 'Kurztext für die Startseite',
      description:
        'Nur bei „Über uns“: steht auf der Startseite neben dem Bild, hinter dem Untertitel.',
    },
    imageField(
      'heroImage',
      'Großes Bild oben',
      'Wird oben auf der Seite groß angezeigt (optional).',
    ),
    {
      type: 'rich-text',
      name: 'body',
      label: 'Text',
      isBody: true,
    },
    descriptionField,
  ],
};
