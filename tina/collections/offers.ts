import type { Collection } from 'tinacms';

import { descriptionField, imageField, saveHint, slugify } from './fields';

export const offers: Collection = {
  name: 'offer',
  label: 'Angebote',
  path: 'content/offers',
  format: 'md',
  defaultItem: () => ({ status: 'active' }),
  ui: {
    router: ({ document }) => `/angebote/${document._sys.filename}`,
    // The filename becomes the URL, e.g. /angebote/kindergeburtstag
    filename: { slugify: (values) => slugify(values?.title) },
  },
  fields: [
    {
      type: 'string',
      name: 'title',
      label: 'Name des Angebots',
      isTitle: true,
      required: true,
      description: saveHint,
    },
    {
      type: 'string',
      name: 'teaser',
      label: 'Kurztext für die Übersicht',
      description:
        'Ein bis zwei Sätze, die auf der Startseite und in der Angebotsübersicht stehen.',
      ui: { component: 'textarea' },
      required: true,
    },
    {
      type: 'string',
      name: 'status',
      label: 'Anzeige',
      description: 'Ob das Angebot derzeit gebucht werden kann.',
      options: [
        { value: 'active', label: 'Aktiv – normal anzeigen' },
        { value: 'notice', label: 'Mit Hinweis anzeigen (z. B. „derzeit nicht verfügbar“)' },
        { value: 'hidden', label: 'Versteckt – nicht auf der Website zeigen' },
      ],
      required: true,
    },
    {
      type: 'string',
      name: 'notice',
      label: 'Hinweistext',
      description: 'Wird nur angezeigt, wenn „Mit Hinweis anzeigen“ gewählt ist.',
    },
    {
      type: 'number',
      name: 'order',
      label: 'Reihenfolge',
      description: 'Kleinere Zahl = weiter vorne (1, 2, 3 …).',
    },
    imageField('image', 'Hauptbild'),
    {
      type: 'string',
      name: 'price',
      label: 'Preis (optional)',
      description: 'Leer lassen, dann steht nur der „Anfragen“-Button da.',
    },
    {
      type: 'string',
      name: 'signup',
      label: 'So meldest du dich an',
      description:
        'Kurzer Hinweis zur Anmeldung, z. B. „Ruf uns bis eine Woche vorher an.“ Erscheint im gelben Kasten unten.',
      ui: { component: 'textarea' },
    },
    {
      type: 'rich-text',
      name: 'body',
      label: 'Beschreibung',
      isBody: true,
    },
    descriptionField,
  ],
};
