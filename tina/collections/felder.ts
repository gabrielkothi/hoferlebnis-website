import type { TinaField } from 'tinacms';

/** Bild mit Pflicht-Bildbeschreibung (für Barrierefreiheit und Google). */
export const bildFeld = (name: string, label: string, description?: string): TinaField => ({
  type: 'object',
  name,
  label,
  description,
  fields: [
    {
      type: 'image',
      name: 'src',
      label: 'Bild',
      description:
        'Bitte nur Fotos bis ca. 5 MB hochladen. Sehr große Handyfotos vorher verkleinern.',
    },
    {
      type: 'string',
      name: 'alt',
      label: 'Bildbeschreibung',
      description:
        'Kurz beschreiben, was auf dem Bild zu sehen ist, z. B. „Kinder füttern die Kälber im Stall“.',
      ui: {
        // Pflicht, sobald ein Bild ausgewählt ist
        validate: (value, data) => {
          const src = (data as Record<string, { src?: string } | undefined> | undefined)?.[name]
            ?.src;
          if (src && !value) return 'Bitte eine kurze Bildbeschreibung eingeben.';
          return undefined;
        },
      },
    },
  ],
});

/** Kurztext für Google (Suchergebnis-Beschreibung). */
export const seoBeschreibung: TinaField = {
  type: 'string',
  name: 'beschreibung',
  label: 'Kurzbeschreibung für Google',
  description:
    'Ein bis zwei Sätze, die bei Google unter dem Titel erscheinen (max. ca. 160 Zeichen).',
  ui: { component: 'textarea' },
};

/** Hinweis, der im Admin oben angezeigt wird. */
export const speicherHinweis =
  'Nach dem Speichern ist die Änderung in ca. 1–2 Minuten auf der Website zu sehen.';
