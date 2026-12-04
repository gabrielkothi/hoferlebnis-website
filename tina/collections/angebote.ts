import type { Collection } from 'tinacms';

import { bildFeld, seoBeschreibung, speicherHinweis } from './felder';

export const Angebote: Collection = {
  name: 'angebot',
  label: 'Angebote',
  path: 'content/angebote',
  format: 'md',
  ui: {
    router: ({ document }) => `/angebote/${document._sys.filename}`,
    filename: {
      // Dateiname = Adresse der Seite, z. B. /angebote/kindergeburtstag
      slugify: (values) =>
        String(values?.titel ?? '')
          .toLowerCase()
          .replace(/ä/g, 'ae')
          .replace(/ö/g, 'oe')
          .replace(/ü/g, 'ue')
          .replace(/ß/g, 'ss')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
    },
  },
  fields: [
    {
      type: 'string',
      name: 'titel',
      label: 'Name des Angebots',
      isTitle: true,
      required: true,
      description: speicherHinweis,
    },
    {
      type: 'string',
      name: 'kurztext',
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
        { value: 'aktiv', label: 'Aktiv – normal anzeigen' },
        { value: 'hinweis', label: 'Mit Hinweis anzeigen (z. B. „derzeit nicht verfügbar“)' },
        { value: 'versteckt', label: 'Versteckt – nicht auf der Website zeigen' },
      ],
      required: true,
    },
    {
      type: 'string',
      name: 'hinweis',
      label: 'Hinweistext',
      description: 'Wird nur angezeigt, wenn „Mit Hinweis anzeigen“ gewählt ist.',
    },
    {
      type: 'number',
      name: 'reihenfolge',
      label: 'Reihenfolge',
      description: 'Kleinere Zahl = weiter vorne (1, 2, 3 …).',
    },
    bildFeld('bild', 'Hauptbild'),
    {
      type: 'string',
      name: 'preis',
      label: 'Preis (optional)',
      description: 'Leer lassen, dann steht nur der „Anfragen“-Button da.',
    },
    {
      type: 'string',
      name: 'anmeldung',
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
    seoBeschreibung,
  ],
};
