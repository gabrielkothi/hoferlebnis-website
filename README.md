# Erlebnisbauernhof Schwarz – hoferlebnis.at

Neue Website des Erlebnisbauernhofs Schwarz in Münzkirchen, mit Admin-Ansicht zum Ändern von Texten, Bildern und Terminen.

- **Technik:** [Astro](https://astro.build) (statische Seiten) · [Tailwind CSS](https://tailwindcss.com) · [TinaCMS](https://tina.io) (Admin)
- **Hosting:** Cloudflare Workers (Gratis-Plan)
- **Plan und Stand:** [`PLAN.md`](PLAN.md)

## Voraussetzungen

Einmalig `setup.ps1` ausführen (installiert VS Code, Git, Node.js LTS, pnpm, GitHub CLI und die VS-Code-Erweiterungen):

```powershell
powershell -ExecutionPolicy Bypass -File .\setup.ps1
```

## Starten

```powershell
pnpm install
pnpm dev
```

| Was     | Adresse                                |
| ------- | -------------------------------------- |
| Website | http://localhost:4321                  |
| Admin   | http://localhost:4321/admin/index.html |

Lokal läuft der Admin im **Local Mode**: Speichern schreibt direkt in die Dateien unter `content/`. Diese Änderungen siehst du dann in `git status` und committest sie wie Code.

## Befehle

| Befehl             | Zweck                                                                                                                       |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`         | Entwicklungsserver mit Admin                                                                                                |
| `pnpm build:local` | Immer lokal bauen, auch wenn Tina-Cloud-Zugangsdaten gesetzt sind                                                           |
| `pnpm build`       | Website bauen. Auf `main` mit `TINA_CLIENT_ID`/`TINA_TOKEN` gegen Tina Cloud, sonst (lokal, Vorschau-Builds) aus `content/` |
| `pnpm preview`     | Fertigen Build lokal wie bei Cloudflare ansehen (vorher `pnpm build:local`)                                                 |
| `pnpm check`       | TypeScript- und Astro-Prüfung                                                                                               |
| `pnpm lint`        | ESLint                                                                                                                      |
| `pnpm format`      | Code mit Prettier formatieren                                                                                               |

## Ordner

```
content/              Inhalte (das bearbeitet der Admin)
  pages/              Startseite, Über uns, Anfahrt, Kontakt, Impressum, Datenschutz
  offers/             je Angebot eine Datei (Dateiname = Adresse, z. B. /angebote/kindergeburtstag)
  events/             je Termin eine Datei (vergangene werden automatisch ausgeblendet)
  albums/             je Fotoalbum eine Datei
  settings.json       Name, Logo, Kontaktdaten, Facebook
public/
  uploads/            Bilder, die im Admin hochgeladen werden
  _headers            Sicherheits-Header für Cloudflare
src/
  components/         Bausteine (Header, Footer, PageContent, OfferCard …)
  layouts/            BaseLayout: Grundgerüst jeder Seite
  lib/                Datenlader (content.ts), bearbeitbare Bereiche (islands.ts), Hilfsfunktionen
  pages/              Seiten; Dateinamen = deutsche Adressen (/angebote, /termine …)
  styles/global.css   Design-Tokens (Farben, Schriften) und Knopf-Stile
tina/                 Admin-Schema (Felder und deutsche Beschriftungen)
docs/                 Bestandsaufnahme der alten Seite, Issue-Liste
tools/                Hilfsskripte (PowerShell)
```

## Konventionen

- **Code auf Englisch:** Variablen, Funktionen, Komponenten, Dateinamen, Inhaltsfelder und Kommentare.
- **Deutsch, wo Menschen es sehen:** Texte auf der Website, Adressen (URLs), Beschriftungen im Admin, Commit-Nachrichten, Doku.
- **Design-Tokens statt Einzelwerte:** Farben, Schriftgrößen und Radien kommen aus `@theme` in `src/styles/global.css` (z. B. `bg-sky`, `text-tomato`, `text-section`, `rounded-card`). Knöpfe: `btn-primary`, `btn-accent`, `btn-light`.
- **Barrierefreiheit:** WCAG 2.2 AA. Alle Farbpaare erreichen mindestens 4,5:1. Bilder brauchen eine Bildbeschreibung (Pflichtfeld im Admin).
- **Neue Dienste** (Formular, Statistik, Karte): Content-Security-Policy in `public/_headers` und die Datenschutzerklärung mit anpassen.

## So funktioniert das Bearbeiten

- Alle Seiten werden **statisch** gebaut und sind dadurch sehr schnell.
- Bearbeitbare Bereiche stecken in `<TinaIsland>` (siehe `src/lib/islands.ts`). Im Admin kann man dort Text anklicken und links das passende Feld ändern.
- Die einzige Route, die nicht statisch ist, ist `/tina-island/[name]`. Sie wird nur vom Admin benutzt. Tina Cloud lehnt Abfragen aus dem Cloudflare Worker ab (403), deshalb liest diese Route die Inhalte aus einer Kopie, die beim Build entsteht (`src/integrations/content-snapshot.ts`).
- Neue bearbeitbare Bereiche: Komponente bauen, in `src/lib/islands.ts` eintragen, auf der Seite in `<TinaIsland name="…">` einpacken.

## Arbeitsweise (Git)

- `main` ist die Live-Version. Änderungen am Code über Branches (`feature/…`, `fix/…`, `content/…`) und Pull Requests.
- Jeder Branch bekommt bei Cloudflare einen eigenen Vorschau-Link.
- Tina (Admin) speichert direkt auf `main`.
- Commit-Nachrichten auf Deutsch, kurz und beschreibend.

## Umgebungsvariablen

Vorlage: `.env.example`. Lokal in `.env` eintragen, bei Cloudflare als Build-Variablen.

| Variable                       | Wofür                              | Ohne Wert                                    |
| ------------------------------ | ---------------------------------- | -------------------------------------------- |
| `PUBLIC_FORMINIT_FORM_ID`      | Kontaktformular (Forminit)         | Formular zeigt stattdessen die Telefonnummer |
| `PUBLIC_GA_ID`                 | Google Analytics 4 (Mess-ID `G-…`) | Kein Cookie-Banner, kein Tracking            |
| `PUBLIC_LIVE`                  | `true` erst zum Livegang           | `noindex` und gesperrte `robots.txt`         |
| `TINA_CLIENT_ID`, `TINA_TOKEN` | Tina Cloud (Phase 4)               | Admin läuft nur lokal                        |

## Bilder

Fotos aus `public/uploads` werden beim Build automatisch in AVIF und WebP in mehreren Breiten umgerechnet (`src/integrations/upload-images.ts`, Ausgabe nach `/_img/`). Im Code immer `<Picture>` statt `<img>` verwenden. Im Entwicklungsmodus wird das Original angezeigt.

## Nächtlicher Neu-Build

`.github/workflows/nightly-rebuild.yml` löst jede Nacht (ca. 3–4 Uhr) einen Cloudflare-Build aus, damit vergangene Termine auch ohne Änderung verschwinden. Dafür braucht das Repo das Secret `CLOUDFLARE_DEPLOY_HOOK_URL` (Deploy Hook aus Cloudflare). Manuell starten: GitHub → Actions → „Nächtlicher Neu-Build“ → Run workflow.

## Bis zum Livegang

Die Seite ist mit `noindex` und einer sperrenden `robots.txt` versteckt. Zum Livegang:

1. Bei Cloudflare die Variable `PUBLIC_LIVE=true` setzen. Damit verschwindet `noindex`, und `robots.txt` erlaubt Suchmaschinen und nennt die Sitemap.
2. In Forminit die Weiterleitung nach dem Absenden auf `https://www.hoferlebnis.at/kontakt/danke` stellen.
