import type { Collection } from 'tinacms';

import { imageField, saveHint, slugify } from './fields';

export const events: Collection = {
  name: 'event',
  label: 'Termine',
  path: 'content/events',
  format: 'md',
  defaultItem: () => ({ fullyBooked: false, dateTentative: false }),
  ui: {
    router: () => '/termine',
    // Filename from date and title, e.g. 2027-03-23-ostertreff
    filename: {
      slugify: (values) => {
        const date = typeof values?.date === 'string' ? values.date.slice(0, 10) : 'termin';
        return `${date}-${slugify(values?.title)}`;
      },
    },
  },
  fields: [
    {
      type: 'string',
      name: 'title',
      label: 'Titel',
      isTitle: true,
      required: true,
      description: saveHint,
    },
    {
      type: 'datetime',
      name: 'date',
      label: 'Datum und Beginn',
      required: true,
      description:
        'Steht das Datum noch nicht fest, ein ungefähres Datum wählen (für die Reihenfolge und das automatische Ausblenden) und unten „Datum noch nicht fix“ anhaken.',
      ui: { dateFormat: 'DD.MM.YYYY', timeFormat: 'HH:mm' },
    },
    {
      type: 'boolean',
      name: 'dateTentative',
      label: 'Datum noch nicht fix',
      description: 'Statt Datum und Uhrzeit wird nur der Monat und der Hinweis darunter angezeigt.',
    },
    {
      type: 'string',
      name: 'dateNote',
      label: 'Hinweis statt Datum',
      description: 'Nur bei „Datum noch nicht fix“, z. B. „In der Karwoche, Termin folgt“.',
    },
    {
      type: 'string',
      name: 'endTime',
      label: 'Ende (Uhrzeit, optional)',
      description: 'z. B. 17:00',
      ui: {
        validate: (value) =>
          value && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(value)
            ? 'Bitte als Uhrzeit eingeben, z. B. 17:00'
            : undefined,
      },
    },
    {
      type: 'string',
      name: 'location',
      label: 'Ort / Treffpunkt',
      description: 'Leer lassen, wenn es am Hof stattfindet.',
    },
    {
      type: 'boolean',
      name: 'fullyBooked',
      label: 'Ausgebucht',
    },
    imageField('image', 'Bild (optional)'),
    {
      type: 'rich-text',
      name: 'body',
      label: 'Beschreibung',
      isBody: true,
    },
  ],
};
