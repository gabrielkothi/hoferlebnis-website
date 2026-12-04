import type { Collection } from 'tinacms';

import { speicherHinweis } from './felder';

/** Alles, was auf jeder Seite vorkommt (Kopf- und Fußzeile). Gibt es nur einmal. */
export const Einstellungen: Collection = {
  name: 'einstellungen',
  label: 'Einstellungen',
  path: 'content',
  format: 'json',
  match: { include: 'einstellungen' },
  ui: {
    global: true,
    allowedActions: { create: false, delete: false },
  },
  fields: [
    {
      type: 'string',
      name: 'name',
      label: 'Name des Hofs',
      required: true,
      description: speicherHinweis,
    },
    {
      type: 'string',
      name: 'slogan',
      label: 'Slogan',
    },
    {
      type: 'image',
      name: 'logo',
      label: 'Logo',
      description: 'Hier kann das Logo jederzeit ausgetauscht werden.',
    },
    {
      type: 'object',
      name: 'kontakt',
      label: 'Kontaktdaten',
      fields: [
        { type: 'string', name: 'strasse', label: 'Straße und Hausnummer' },
        { type: 'string', name: 'plz', label: 'PLZ' },
        { type: 'string', name: 'ort', label: 'Ort' },
        { type: 'string', name: 'telefon', label: 'Telefon' },
        { type: 'string', name: 'mobil', label: 'Mobil' },
        { type: 'string', name: 'email', label: 'E-Mail' },
      ],
    },
    {
      type: 'string',
      name: 'facebook',
      label: 'Facebook-Link',
    },
  ],
};
