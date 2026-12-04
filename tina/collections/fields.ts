import type { TinaField } from 'tinacms';

/** Shown under the title field of every collection. */
export const saveHint =
  'Nach dem Speichern ist die Änderung in ca. 1–2 Minuten auf der Website zu sehen.';

/** Turns a German title into a URL-safe filename, e.g. „Räume mieten“ → "raeume-mieten". */
export function slugify(value: unknown): string {
  return String(value ?? '')
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Image with alt text. The alt text is required as soon as an image is chosen. */
export function imageField(name: string, label: string, description?: string): TinaField {
  return {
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
          validate: (value, data) => {
            const record = data as Record<string, { src?: string } | undefined> | undefined;
            if (record?.[name]?.src && !value) return 'Bitte eine kurze Bildbeschreibung eingeben.';
            return undefined;
          },
        },
      },
    ],
  };
}

/** Meta description for search engines. */
export const descriptionField: TinaField = {
  type: 'string',
  name: 'description',
  label: 'Kurzbeschreibung für Google',
  description:
    'Ein bis zwei Sätze, die bei Google unter dem Titel erscheinen (max. ca. 160 Zeichen).',
  ui: { component: 'textarea' },
};
