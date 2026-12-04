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

| Befehl             | Zweck                                                                                        |
| ------------------ | -------------------------------------------------------------------------------------------- |
| `pnpm dev`         | Entwicklungsserver mit Admin                                                                 |
| `pnpm build:local` | Website bauen, ohne Tina Cloud (zum Testen)                                                  |
| `pnpm build`       | Website bauen mit Tina Cloud (so baut Cloudflare, braucht `TINA_CLIENT_ID` und `TINA_TOKEN`) |
| `pnpm preview`     | Fertigen Build lokal wie bei Cloudflare ansehen (vorher `pnpm build:local`)                  |
| `pnpm check`       | TypeScript- und Astro-Prüfung                                                                |
| `pnpm lint`        | ESLint                                                                                       |
| `pnpm format`      | Code mit Prettier formatieren                                                                |

## Ordner

```
content/            Inhalte (das bearbeitet der Admin)
  seiten/           Startseite, Über uns, Anfahrt, Kontakt, Impressum, Datenschutz
  angebote/         je Angebot eine Datei
  termine/          je Termin eine Datei (vergangene werden automatisch ausgeblendet)
  fotoalben/        je Album eine Datei
  einstellungen.json  Name, Logo, Kontaktdaten, Facebook
public/uploads/     Bilder, die im Admin hochgeladen werden
src/
  components/       Bausteine (Kopfzeile, Fußzeile, Seiteninhalt …)
  layouts/          Grundgerüst jeder Seite
  lib/              Datenlader, bearbeitbare Bereiche („Inseln“), Hilfsfunktionen
  pages/            Seiten und Adressen
  styles/           Tailwind und Design-Tokens
tina/               Admin-Schema (welche Felder es gibt, deutsche Beschriftungen)
docs/               Bestandsaufnahme der alten Seite, Übergabe-Notizen
tools/              Hilfsskripte
```

## So funktioniert das Bearbeiten

- Alle Seiten werden **statisch** gebaut und sind dadurch sehr schnell.
- Bearbeitbare Bereiche stecken in `<TinaIsland>` (siehe `src/lib/islands.ts`). Im Admin kann man dort Text anklicken und links das passende Feld ändern.
- Die einzige Route, die nicht statisch ist, ist `/tina-island/[name]`. Sie wird nur vom Admin benutzt.
- Neue bearbeitbare Bereiche: Komponente bauen, in `src/lib/islands.ts` eintragen, auf der Seite in `<TinaIsland name="…">` einpacken.

## Arbeitsweise (Git)

- `main` ist die Live-Version. Änderungen am Code über Branches (`feature/…`, `fix/…`, `content/…`) und Pull Requests.
- Jeder Branch bekommt bei Cloudflare einen eigenen Vorschau-Link.
- Tina (Admin) speichert direkt auf `main`.
- Commit-Nachrichten auf Deutsch, kurz und beschreibend.

## Bis zum Livegang

Die Seite ist mit `noindex` und einer sperrenden `robots.txt` versteckt. Zum Livegang:

1. Bei Cloudflare die Variable `PUBLIC_LIVE=true` setzen.
2. `public/robots.txt` auf „alles erlaubt“ plus Sitemap umstellen.
