import type { Collection } from 'tinacms';

import { saveHint } from './fields';

/** Site-wide settings used in header and footer. Exactly one document. */
export const settings: Collection = {
  name: 'settings',
  label: 'Einstellungen',
  path: 'content',
  format: 'json',
  match: { include: 'settings' },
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
      description: saveHint,
    },
    {
      type: 'string',
      name: 'tagline',
      label: 'Slogan',
    },
    {
      type: 'image',
      name: 'logo',
      label: 'Logo',
      description: 'Hier kann das Logo jederzeit ausgetauscht werden.',
    },
    {
      type: 'image',
      name: 'shareImage',
      label: 'Vorschaubild beim Teilen',
      description:
        'Erscheint, wenn jemand die Website auf Facebook oder WhatsApp teilt (für Seiten ohne eigenes Bild). Am besten ein Querformat-Foto.',
    },
    {
      type: 'object',
      name: 'contact',
      label: 'Kontaktdaten',
      fields: [
        { type: 'string', name: 'street', label: 'Straße und Hausnummer' },
        { type: 'string', name: 'postalCode', label: 'PLZ' },
        { type: 'string', name: 'city', label: 'Ort' },
        { type: 'string', name: 'phone', label: 'Telefon' },
        { type: 'string', name: 'mobile', label: 'Mobil' },
        { type: 'string', name: 'email', label: 'E-Mail' },
      ],
    },
    {
      type: 'object',
      name: 'location',
      label: 'Lage auf der Karte',
      description:
        'Koordinaten für die Karte bei „Anfahrt“. Ermitteln: Adresse in openstreetmap.org suchen, Rechtsklick auf den Hof → „Adresse anzeigen“.',
      fields: [
        { type: 'number', name: 'latitude', label: 'Breitengrad (z. B. 48.4652)' },
        { type: 'number', name: 'longitude', label: 'Längengrad (z. B. 13.6140)' },
      ],
    },
    {
      type: 'string',
      name: 'facebook',
      label: 'Facebook-Link',
      ui: {
        validate: (value) =>
          value && !/^https:\/\/(www\.)?facebook\.com\//.test(value)
            ? 'Bitte den vollständigen Facebook-Link eingeben (beginnt mit https://www.facebook.com/).'
            : undefined,
      },
    },
  ],
};
