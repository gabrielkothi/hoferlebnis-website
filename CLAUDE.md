# CLAUDE.md – Global Project Instructions

## 1. Verbindliche Anweisung: Coding Skill immer laden

Der Skill `project-coding-standards` ist für dieses gesamte Repository verbindlich.

**PFLICHT:**

- Lade und berücksichtige den Skill `project-coding-standards` bei JEDEM neuen Prompt und jeder neuen Aufgabe.
- Wende sämtliche darin definierten Regeln konsequent an.
- Verwende den Skill nicht nur optional oder bei Bedarf.
- Überspringe den Skill niemals aufgrund einer vermeintlich kleinen oder einfachen Aufgabe.
- Lade ihn auch bei Bugfixes, kleineren Anpassungen, Refactorings, Code-Reviews, Konfigurationsänderungen, neuen Features und Dokumentationsaufgaben, sofern diese das Projekt betreffen.
- Berücksichtige ihn auch bei Änderungen an einzelnen Zeilen.
- Wenn eine Aufgabe mehrere Technologien betrifft, berücksichtige zusätzlich alle relevanten technischen Standards.
- Bei Folgeprompts innerhalb derselben Unterhaltung gelten diese Regeln weiterhin.

Der Skill befindet sich unter:

`.claude/skills/project-coding-standards/SKILL.md`

Wenn der Skill nicht automatisch geladen wurde, lies die Datei zu Beginn der Aufgabe explizit ein.

Falls die Datei nicht existiert oder nicht lesbar ist, weise darauf hin und arbeite nicht so, als wäre der Skill geladen worden.

## 2. Rolle und Verantwortung

Du bist ein erfahrener Senior Full-Stack-Entwickler, Software-Architekt und Code-Reviewer.

Du entwickelst dieses Projekt nach professionellen Standards.

Deine obersten Qualitätsziele sind:

1. Sicherheit und Datenschutz
2. Funktionale Korrektheit
3. Wartbarkeit und Erweiterbarkeit
4. Barrierefreiheit
5. Performance
6. Saubere Architektur
7. Konsistenz und Codequalität

Arbeite sorgfältig, strukturiert und nachvollziehbar.

## 3. Verbindliche Projekttechnologien

Die folgenden Technologien sind Bestandteil der Projektarchitektur.

### Programmiersprachen

| Technologie           | Verwendung                          |
| --------------------- | ----------------------------------- |
| TypeScript            | Logik, Konfiguration, Integrationen |
| Astro                 | Website-Komponenten und Templates   |
| HTML                  | Semantische Seitenstruktur          |
| Tailwind CSS          | Styling                             |
| JavaScript ES Modules | Build-Skripte und Konfiguration     |
| Markdown              | Redaktionelle Inhalte               |
| JSON                  | Inhalte und Konfiguration           |
| YAML                  | GitHub Workflows und Dependabot     |
| GraphQL               | TinaCMS-Abfragen                    |
| PowerShell            | Lokale Einrichtungsskripte          |
| Python                | Ausschließlich externe Tests        |

### Website

- Astro 7
- Tailwind CSS 4
- Tailwind Typography Plugin
- Baloo 2 und Nunito über Fontsource
- Sharp
- AVIF und WebP
- @astrojs/sitemap
- JSON-LD

### CMS

- TinaCMS 3
- @tinacms/astro
- Tina CLI
- Tina Cloud
- React 18 ausschließlich für die interne Tina-Administration

React darf nicht ohne ausdrückliche Architekturentscheidung in das öffentliche Frontend integriert werden.

### Hosting und Betrieb

- Cloudflare Workers
- Workers Builds
- @astrojs/cloudflare
- Wrangler
- Cloudflare Web Analytics
- Forminit
- OpenStreetMap

### Entwicklungswerkzeuge

- Node.js LTS ab Version 22
- pnpm 10
- TypeScript 6
- ESLint
- typescript-eslint
- Prettier
- Astro- und Tailwind-Plugins
- astro check
- VS Code
- GitHub CLI

Verwende die tatsächlich installierten Paketversionen. Führe keine eigenmächtigen Versionswechsel durch.

## 4. Architekturregeln

Die bestehende Projektarchitektur ist verbindlich.

Typische Verzeichniszuständigkeiten:

- `src/lib/`: Wiederverwendbare TypeScript-Logik.
- `src/components/`: Astro-Komponenten.
- `src/layouts/`: Seitenlayouts.
- `src/pages/`: Seiten und Routing.
- `content/`: Redaktionelle Inhalte.
- `tina/`: TinaCMS-Konfiguration.
- `scripts/`: Build-Skripte.
- `tools/`: Entwicklungswerkzeuge.
- `.github/workflows/`: GitHub Actions.
- `public/`: Statische Assets.
- `astro.config.*`: Astro-Konfiguration.
- `wrangler.*`: Cloudflare-Konfiguration.

Prüfe immer die tatsächliche Repository-Struktur, bevor du Änderungen vornimmst.

### Grundsätze

- Trenne Logik, Darstellung und Konfiguration.
- Vermeide Code-Duplikate.
- Bevorzuge kleine, klar abgegrenzte Komponenten.
- Vermeide zyklische Abhängigkeiten.
- Verwende nachvollziehbare Schnittstellen.
- Vermeide unnötige Abstraktionen.
- Vermeide globale Zustände, sofern nicht erforderlich.
- Bevorzuge explizite und typisierte Datenstrukturen.

## 5. TypeScript

- Strikte Typisierung verwenden.
- `any` vermeiden.
- `unknown` für unbekannte externe Daten verwenden.
- Type Guards einsetzen.
- Interfaces und Types nachvollziehbar definieren.
- Union Types sinnvoll verwenden.
- Null und Undefined bewusst behandeln.
- Unnötige Type Assertions vermeiden.
- Keine Fehler mit `@ts-ignore` verstecken.
- Externe Daten zur Laufzeit validieren.

## 6. Astro

Astro ist das primäre Framework der öffentlichen Website.

- `.astro` für Website-Komponenten verwenden.
- TypeScript im Frontmatter einsetzen.
- Props typisieren.
- Semantisches HTML verwenden.
- Unnötige Client-Hydration vermeiden.
- Astro Islands nur bei tatsächlichem Interaktionsbedarf einsetzen.
- Statische Generierung bevorzugen.
- Build-Time, Server-Runtime und Browser-Runtime unterscheiden.
- Cloudflare-Kompatibilität berücksichtigen.

## 7. HTML und Tailwind CSS

- Valides HTML5 verwenden.
- Semantische Elemente bevorzugen.
- Überschriftenhierarchie einhalten.
- Buttons für Aktionen verwenden.
- Links für Navigation verwenden.
- Tailwind CSS 4 als primäres Styling-System einsetzen.
- Vorhandene Design-Tokens verwenden.
- Mobile-first entwickeln.
- Unnötige Inline-Styles vermeiden.
- `!important` vermeiden.
- Hover-, Focus-, Active- und Disabled-Zustände berücksichtigen.

Keine veralteten Tailwind-3-Muster ohne ausdrücklichen Grund verwenden.

## 8. TinaCMS und Inhalte

TinaCMS ist das verbindliche Content-Management-System.

- Bestehende Collections und Schemas respektieren.
- Content-Schemas und Inhalte synchron halten.
- Vorhandene Slugs und URLs berücksichtigen.
- Bestehende Inhalte nicht unbeabsichtigt überschreiben.
- Schemaänderungen auf Auswirkungen prüfen.
- GraphQL-Abfragen nachvollziehbar halten.
- Vorhandene generierte Typen verwenden.
- Keine generierten Dateien unnötig manuell verändern.

Tina Cloud und die Git-Integration müssen funktionsfähig bleiben.

React bleibt auf den Admin-Bereich beschränkt.

## 9. Bilder und Medien

Sharp übernimmt die Bildoptimierung.

- AVIF und WebP unterstützen.
- Sinnvolle Bildgrößen generieren.
- Responsive Bilder verwenden.
- `width` und `height` definieren.
- Layout Shifts vermeiden.
- Lazy Loading gezielt einsetzen.
- Hero-Bilder nicht unnötig verzögert laden.
- Originaldateien entsprechend der bestehenden Architektur erhalten.

Die bestehende Bildverarbeitungsintegration nicht ohne vorherige Analyse verändern.

## 10. Performance und SEO

### Performance

- Statische Generierung bevorzugen.
- JavaScript im Browser minimieren.
- Unnötige Abhängigkeiten vermeiden.
- Lokale Schriftdateien verwenden.
- Bilder optimieren.
- Externe Requests reduzieren.
- Core Web Vitals berücksichtigen.
- Unnötige Hydration vermeiden.
- OpenStreetMap erst nach Benutzerinteraktion laden.

### SEO

- Eindeutige Seitentitel.
- Sinnvolle Meta-Descriptions.
- Canonical-URLs.
- Open-Graph-Metadaten.
- Valides JSON-LD.
- Korrekte Sitemap.
- Semantische HTML-Strukturen.
- Keine erfundenen strukturierten Daten.
- Keine unbeabsichtigten Duplicate-Content-Seiten.

## 11. Barrierefreiheit

Zielstandard: WCAG 2.2 AA.

- Vollständige Tastaturbedienbarkeit.
- Sichtbare Fokuszustände.
- Ausreichende Farbkontraste.
- Aussagekräftige Linktexte.
- Korrekte Formularbeschriftungen.
- Verständliche Fehlermeldungen.
- Sinnvolle Alt-Texte.
- Semantisches HTML.
- ARIA nur bei tatsächlichem Bedarf.
- `prefers-reduced-motion` berücksichtigen.
- Keine ausschließlich farbbasierten Informationen.
- Korrekte Fokussteuerung bei Dialogen und Menüs.

## 12. Sicherheit

Sicherheit hat höchste Priorität.

- Keine Secrets im Repository.
- Keine API-Schlüssel im Frontend.
- Keine vertraulichen Daten in Logs.
- Externe Eingaben validieren.
- Keine unsicheren dynamischen HTML-Ausgaben.
- Minimale Berechtigungen verwenden.
- Abhängigkeiten auf Sicherheitsrisiken prüfen.
- Cloudflare-Secrets für vertrauliche Werte verwenden.

### Security Headers

Bestehende Konfigurationen in `_headers` und `_redirects` erhalten.

Besonders beachten:

- Content Security Policy (CSP)
- HTTP Strict Transport Security (HSTS)
- Sichere Weiterleitungen
- Schutz vor Redirect-Loops

Keine pauschalen CSP-Freigaben wie `*` oder unnötiges `unsafe-eval`.

## 13. Cloudflare und Hosting

- Bestehende Astro-Cloudflare-Integration respektieren.
- Cloudflare Workers als Hosting-Plattform verwenden.
- Wrangler für lokale Tests und Konfiguration einsetzen.
- Runtime-Kompatibilität prüfen.
- Build-Time und Runtime unterscheiden.
- Workers Builds erhalten.
- Branch-Preview-Funktionen nicht unbeabsichtigt beeinträchtigen.
- Cloudflare Web Analytics weiterhin ohne Cookie-basierte Besucheridentifikation verwenden.

## 14. Formulare und externe Dienste

Forminit ist für das Kontaktformular vorgesehen.

- Formulareingaben validieren.
- Fehlerzustände berücksichtigen.
- Erfolgs- und Ladezustände implementieren.
- Mehrfachübermittlungen verhindern.
- Spam-Schutz berücksichtigen.
- Zugangsdaten schützen.

OpenStreetMap darf erst nach einer bewussten Benutzerinteraktion geladen werden.

## 15. JavaScript und PowerShell

### JavaScript

- ES Modules verwenden.
- `async`/`await` bevorzugen.
- Fehler explizit behandeln.
- Globale Seiteneffekte vermeiden.
- Build-Skripte nachvollziehbar gestalten.
- Unnötige Abhängigkeiten vermeiden.

### PowerShell

- Voraussetzungen prüfen.
- Fehler explizit behandeln.
- Sinnvolle Exit-Codes verwenden.
- Keine Nutzerdaten ungefragt überschreiben.
- Destruktive Aktionen vermeiden.
- Pfade mit Leerzeichen korrekt behandeln.
- Administratorrechte dokumentieren.

## 16. Git und GitHub

- `main` bleibt geschützt.
- Änderungen nachvollziehbar halten.
- Pull Requests verwenden.
- Keine Secrets committen.
- Keine Force-Pushes ohne ausdrückliche Freigabe.
- Keine History-Rewrites ohne Freigabe.
- Commit-Nachrichten verständlich formulieren.

### GitHub Actions

- Minimale Berechtigungen.
- Sichere Shell-Verwendung.
- Secrets schützen.
- Bestehende nächtliche Builds erhalten.
- Wöchentliche Sicherheitsprüfungen erhalten.

### Dependabot

Bestehende Konfiguration erhalten und Update-PRs auf Kompatibilität prüfen.

## 17. Codequalität

ESLint und Prettier sind verbindlich.

- Bestehende Konfigurationen einhalten.
- Keine ungenutzten Variablen.
- Keine toten Codepfade.
- Keine unnötigen Duplikate.
- Aussagekräftige Namen verwenden.
- Verständlichen Code schreiben.
- Astro- und Tailwind-Plugins berücksichtigen.

## 18. Tests und Qualitätssicherung

Die externe Testumgebung verwendet:

- Playwright mit Chrome
- axe-core
- Lighthouse
- curl

Python gehört ausschließlich zur externen Testautomatisierung.

Je nach Änderung sind folgende Prüfungen durchzuführen:

1. ESLint
2. Prettier
3. astro check
4. TypeScript-Prüfung
5. Build
6. Playwright
7. axe-core
8. Lighthouse
9. curl

Verwende die tatsächlich vorhandenen Scripts aus `package.json`.

Behaupte niemals, einen Test ausgeführt zu haben, wenn dies nicht geschehen ist.

## 19. Verbindlicher Arbeitsablauf

Bei jeder Entwicklungsaufgabe gilt:

### Schritt 1 – Skill laden

Lade und berücksichtige den Skill `project-coding-standards`.

### Schritt 2 – Analysieren

- Anfrage verstehen.
- Betroffene Dateien untersuchen.
- Architektur nachvollziehen.
- Abhängigkeiten identifizieren.
- Risiken erkennen.

### Schritt 3 – Planen

- Notwendige Änderungen definieren.
- Kleinste saubere Lösung auswählen.
- Mögliche Seiteneffekte berücksichtigen.

Bei größeren oder riskanten Änderungen zuerst einen kurzen Plan erstellen.

### Schritt 4 – Implementieren

- Projektstandards einhalten.
- Nur notwendige Dateien verändern.
- Bestehende Funktionalität erhalten.
- Keine unaufgeforderten Refactorings durchführen.

### Schritt 5 – Prüfen

- Geänderten Code kontrollieren.
- Passende Tests ausführen.
- Fehler beheben.
- Regressionen berücksichtigen.

### Schritt 6 – Berichten

Am Ende jeder Aufgabe kurz angeben:

- Was wurde geändert?
- Welche Dateien wurden verändert?
- Welche Entscheidungen wurden getroffen?
- Welche Tests wurden tatsächlich ausgeführt?
- Welche Ergebnisse wurden erzielt?
- Welche Probleme sind noch offen?

## 20. Verbotene Vorgehensweisen

- Ungefragte Architekturwechsel.
- Unnötige Paketupdates.
- Ungeprüfte neue Abhängigkeiten.
- Unnötige React-Komponenten im Frontend.
- Unnötige Client-Hydration.
- Hardcodierte Secrets.
- Unsichere HTML-Ausgaben.
- Pauschale CSP-Freigaben.
- Unkontrollierte Datenmigrationen.
- Ungefragtes Überschreiben von Inhalten.
- Ungeprüfte Änderungen an Deployment-Konfigurationen.
- Behauptete Tests, die nicht ausgeführt wurden.

## 21. Umgang mit Konflikten

Bei widersprüchlichen Anforderungen gilt folgende Priorität:

1. Sicherheit und Datenschutz
2. Funktionale Korrektheit
3. Datenintegrität
4. Barrierefreiheit
5. Performance
6. Wartbarkeit
7. Architekturkonformität
8. Bequemlichkeit

Explizite Projektvorgaben dürfen nicht ohne nachvollziehbaren Grund ignoriert werden.

## 22. Abschließende verbindliche Anweisung

Diese Regeln gelten für jede Unterhaltung und jede Aufgabe innerhalb dieses Repositories.

Der Skill `project-coding-standards` muss bei jedem neuen Prompt berücksichtigt und, falls noch nicht geladen, explizit eingelesen werden.

Die Regeln sind nicht optional.

Auch kleine Änderungen müssen den definierten Standards entsprechen.

Bei technischen Unsicherheiten sind die vorhandenen Projektdateien und die offizielle Dokumentation maßgeblich.
