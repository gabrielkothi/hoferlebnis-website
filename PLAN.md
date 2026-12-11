# Erlebnisbauernhof Schwarz – Neubau hoferlebnis.at

Umsetzungsplan für den kompletten Neubau von **www.hoferlebnis.at** (Erlebnisbauernhof in Münzkirchen) inkl. einfacher Admin-Oberfläche.

- **Arbeitsverzeichnis:** `C:\git\HoferlebnisWebsite`
- **IDE:** Visual Studio Code
- **Projekt-Board:** https://github.com/users/gabrielkothi/projects/1
- **Stand:** 11.12.2026, v5 (live seit 10.12.2026 auf www.hoferlebnis.at)

---

## Aktueller Stand

- **Phase 0 erledigt:** Astro 7 + Tailwind 4 + TinaCMS-Gerüst liegt im Repo `gabrielkothi/hoferlebnis-website` (Branch `main`). Build, Typprüfung, Lint und visuelles Bearbeiten im Admin (Local Mode) getestet.
- Alte Bilder sind gesichert (`alt/bilder/`, nicht im Repo). Das alte Logo liegt unter `public/uploads/logo.png`.
- **Änderung:** Hosting auf **Cloudflare Workers** statt Pages (siehe 3.2).
- Arbeitsweise: Claude baut und testet in der Cloud und pusht ins Repo, Gabriel macht `git pull`.
- **Design C „Fröhlich & Verspielt“ gewählt** (04.12.2026) und in den Code übernommen (Branch `feature/design-c`). Entwürfe: Design-Leinwand „Hoferlebnis – Design-Entwürfe A/B/C“.
- **Code-Standards nachgezogen** (Branch `refactor/standards`): englische Bezeichner, Sicherheits-Header, Barrierefreiheit (axe ohne Befund), Abhängigkeiten geprüft.
- **Phase 3 (Teil 1)** auf Branch `feature/phase-3-basis`: Kontaktformular (Forminit), Bildoptimierung, Sitemap, robots.txt, JSON-LD, Weiterleitungen, Karte nach Klick.
- **Live-Vorschau:** https://hoferlebnis-website.kothbauergabriel.workers.dev (Cloudflare Workers Builds, `noindex`), Vorschau-Link pro Pull Request.
- **Phase 3 (Teil 2):** nächtlicher Neu-Build. (Cookie-Banner + GA4 waren vorbereitet, am 05.12. durch Cloudflare Web Analytics ersetzt, siehe 3.5.)
- **Phase 4 (05.12.2026):** Tina Cloud läuft live (Login über GitHub, Speichern committet auf `main`). Visuelles Bearbeiten auf allen Seiten inkl. Termine, Fotos und Angebots-Karten. Tina Cloud lehnt Abfragen aus dem Worker mit 403 ab, daher liest der Editor aus einer Build-Kopie (`content-snapshot`).
- **Phase 4 abgeschlossen (06.12.2026):** Mama arbeitet selbstständig im Admin. Fotos-Seite auf ihren Wunsch entfernt, Termine ohne fixes Datum möglich (#56).
- **Phase 6 – Livegang (10.12.2026):** Domain bei easyname (Mail Business, Inhaberin Sandra Kothbauer), DNS bei Cloudflare, Postfach `info@hoferlebnis.at` bei easyname CloudPit, Website live auf https://www.hoferlebnis.at. SPF, DKIM und DMARC bestehen (Test 11.12.).
- **Nächster Schritt:** Abschluss mit Tech-Media Ende Dezember (#60). Danach nur noch Pflege (siehe „Danach“).

## 0. Startreife – was zum Programmieren nötig ist (und was nicht)

**Nötig, um mit dem Programmieren zu starten:**

- [x] `setup.ps1` ausgeführt (VS Code, Git, Node.js LTS, pnpm, GitHub CLI, Erweiterungen)
- [ ] Git-Identität gesetzt (`git config --global user.name / user.email`)
- [ ] `gh auth login` mit dem GitHub-Account `gabrielkothi`
- [ ] GitHub-Repo `gabrielkothi/hoferlebnis-website` angelegt (✅) und nach `C:\git\HoferlebnisWebsite` geklont

**Erst später nötig, blockiert den Start NICHT:**

| Was                                | Spätestens bei                                                                         |
| ---------------------------------- | -------------------------------------------------------------------------------------- |
| Endgültiges Design                 | Phase 3 (Styling). Das Gerüst, das Inhaltsmodell und der Admin können vorher entstehen |
| Cloudflare-Account (Hosting)       | Phase 3, wenn der erste Vorschau-Link gebraucht wird                                   |
| Tina-Cloud-Account                 | Phase 4. Lokal läuft Tina ohne Cloud (Local Mode)                                      |
| Neue Fotos, Impressumsdaten        | Phase 5. Bis dahin alte Fotos und Platzhalter                                          |
| Formular-Dienst / Empfängeradresse | Phase 3 (Test mit privater Adresse möglich)                                            |
| Google-Analytics-Property          | Phase 5                                                                                |
| **Domain + E-Mail (Tech-Media)**   | **Erst beim Livegang (Phase 6).** Bis dahin läuft alles unter `*.workers.dev`          |

---

## 1. Ziele

1. **Moderne Website**: schnell, mobil zuerst, barrierearm, gut bei Google auffindbar.
2. **Admin-Ansicht für Nicht-Techniker**: Mama ändert Texte, Bilder und Termine selbst und kann das Layout dabei nicht kaputt machen.
3. **Rechtlich sauber**: neues Impressum und neue Datenschutzerklärung nach österreichischem Recht. Alte Texte werden **nicht** übernommen.
4. **Design wird vorher abgestimmt**: mehrere Optionen zur Auswahl, gestylt wird erst nach Freigabe.
5. **So günstig wie möglich**: kein eigener Server, Gratis-Stufen wo möglich.
6. **Unabhängigkeit**: Website, Domain und E-Mail liegen künftig in **eigenen Accounts** der Familie, nicht mehr bei Tech-Media.
7. **So schnell wie möglich live**, ohne bei Recht und Qualität zu sparen.

## 2. Abgestimmte Entscheidungen

| Thema           | Entscheidung                                                                                                          |
| --------------- | --------------------------------------------------------------------------------------------------------------------- |
| Auftritt / Name | **Erlebnisbauernhof Schwarz** (Domain bleibt hoferlebnis.at)                                                          |
| Logo            | Vorerst das **alte Logo**. Ein neues kommt eventuell später, deshalb ist es im Admin austauschbar.                    |
| Preise          | **Wie derzeit**: Die alte Seite zeigt **keine Preise**, stattdessen „Anfragen“-Button. Preisfeld im Admin optional    |
| Anrede          | Durchgehend **du / ihr**                                                                                              |
| Admin / CMS     | **TinaCMS** mit Tina Cloud, Gratis-Plan (2 Benutzer: Gabriel + Mama)                                                  |
| Hosting         | **Cloudflare Workers**, Gratis-Plan, eigener Account (**geändert** von Netlify und dann von Pages, Begründung in 3.2) |
| Domain          | Bleibt **hoferlebnis.at**, Umzug weg von Tech-Media in eigenen Account (**TODO**, erst zum Livegang)                  |
| E-Mail          | Gemeinsame Hof-Adresse `info@hoferlebnis.at`, künftig selbst verwaltet (**TODO**)                                     |
| Kontaktformular | Anfragen gehen an die **gemeinsame Hof-Adresse**                                                                      |
| Aktuelles       | **Termine / Veranstaltungen** (vergangene Termine werden automatisch ausgeblendet)                                    |
| Social Media    | **Facebook** (facebook.com/hoferlebnis)                                                                               |
| Fotos           | **Alte Website-Fotos + neue eigene Fotos**                                                                            |
| Testen          | **Vorschau-Link** für jede Änderung, live erst nach Freigabe                                                          |
| Statistik       | **Cloudflare Web Analytics** (gratis, ohne Cookies, kein Banner). Google Analytics verworfen (05.12.), siehe 3.5      |
| Zeitplan        | **So schnell wie möglich**                                                                                            |

## 3. Technik

### 3.1 Stack

| Baustein  | Wahl                                                                                         | Hinweis                                                                                                                                                         |
| --------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework | **Astro** (TypeScript), `output: 'static'`                                                   | Erzeugt statische, sehr schnelle Seiten                                                                                                                         |
| Styling   | **Tailwind CSS**                                                                             |                                                                                                                                                                 |
| CMS       | **TinaCMS** + `@tinacms/astro`                                                               | Visuelles Bearbeiten ohne React. Bei statischer Ausgabe werden die bearbeitbaren Bereiche in `<TinaIsland>` gekapselt. Klick-zum-Bearbeiten über `tinaField()`. |
| Code      | GitHub-Repo `gabrielkothi/hoferlebnis-website`                                               | Jede Inhaltsänderung ist ein Commit und lässt sich rückgängig machen                                                                                            |
| Hosting   | **Cloudflare Workers** (Free) mit statischen Dateien                                         | Vorschau-Link pro Branch/PR, HTTPS, eigene Domain später. Statische Seiten kosten keine Worker-Anfragen, nur die Admin-Route `/tina-island/*` läuft als Worker  |
| Formular  | **Forminit** (gewählt 04.12.2026), Gratis 100 Anfragen/Monat, Daten in Irland (EU), Honeypot | Funktioniert auch ohne eigene Domain                                                                                                                            |
| Bilder    | Astro-Bildoptimierung (AVIF/WebP)                                                            | Große Handyfotos werden beim Build verkleinert                                                                                                                  |
| Schriften | Lokal eingebunden (`@fontsource`)                                                            | Kein Google-Fonts-CDN (DSGVO)                                                                                                                                   |
| Node      | Aktuelle **LTS**-Version, in `.nvmrc` und `package.json` (`engines`) festgehalten            | Gleiche Version lokal und beim Hoster                                                                                                                           |

### 3.2 Warum Cloudflare Workers (statt Netlify bzw. Pages)

Jedes Speichern im Admin erzeugt einen Commit und damit einen neuen Live-Deploy.

- **Netlify Free:** 300 Credits pro Monat, ein Live-Deploy kostet 15 Credits. Das sind **höchstens ca. 20 Live-Deploys im Monat**, und Traffic geht zusätzlich von den Credits ab. Sind die Credits aufgebraucht, wird die Seite pausiert. Zu knapp.
- **Cloudflare Pages:** Der aktuelle Astro-Adapter (`@astrojs/cloudflare` v14) unterstützt Pages **nicht mehr**, nur noch Workers. TinaCMS braucht bei statischen Seiten einen Adapter für die Bearbeiten-Route. Pages fällt damit weg.
- **Cloudflare Workers Free (gewählt):** 3.000 Build-Minuten pro Monat (ein Build dauert ca. 1–2 Minuten, das reicht für weit über 500 Builds), statische Dateien unbegrenzt und gratis, 100.000 Worker-Anfragen pro Tag (braucht nur der Admin), Vorschau-Link pro Branch inklusive (als Kommentar im Pull Request).
- Nachteil wie bei Pages: Es gibt kein eingebautes Formular. Deshalb nutzen wir einen externen Formular-Dienst (siehe 3.1).
- Hinweis: Der Adapter legt automatisch einen KV-Speicher für Sitzungen an. Wir nutzen ihn nicht, er ist im Gratis-Plan enthalten.

### 3.3 Kosten (Stand: Recherche 04.12.2026, vor Abschluss erneut prüfen)

| Posten                   | Erwartete Kosten                         |
| ------------------------ | ---------------------------------------- |
| Tina Cloud               | Gratis-Plan mit **2 Benutzern**          |
| Cloudflare Workers       | Gratis (3.000 Build-Minuten/Monat)       |
| Formular-Dienst          | Gratis-Stufe                             |
| Cloudflare Web Analytics | Gratis                                   |
| Domain hoferlebnis.at    | Jahresgebühr beim neuen Registrar (TODO) |
| E-Mail                   | Je nach Anbieter (TODO, siehe 3.6)       |

### 3.4 Git-Workflow & Deployment

```
Gabriel (VS Code) ─► feature/xyz ─► Pull Request ─► Cloudflare-Vorschau-Link ─► prüfen ─► Merge auf main ─► live
Mama (Tina-Admin) ─────────────────────────────► Commit direkt auf main ─────────────────────────────────► live
```

- `main` ist geschützt: Gabriel merged nur per Pull Request, Tina darf direkt committen.
- Branch-Namen: `feature/...`, `fix/...`, `content/...`
- Commit-Nachrichten auf Deutsch, kurz und beschreibend
- **Vor dem Livegang:** Die Seite läuft unter `hoferlebnis.<account>.workers.dev` mit `noindex`, damit Google sie noch nicht aufnimmt.
- **Rückgängig machen:** Jede Änderung ist ein Commit, jeder Stand lässt sich wiederherstellen. Cloudflare kann außerdem auf frühere Deployments zurückrollen.

### 3.5 Besucherstatistik (Entscheidung 05.12.2026)

- **Cloudflare Web Analytics** statt Google Analytics: gratis, ohne Limit, im bestehenden Cloudflare-Konto, **keine Cookies, kein Cookie-Banner**. Zeigt Seitenaufrufe, Besuche, Herkunft, Länder, Geräte, Ladezeiten. Keine Ziele/Ereignisse.
- Eingebunden über `PUBLIC_CF_ANALYTICS_TOKEN` (Build-Variable). Im Tina-Editor (iframe) wird nicht gezählt.
- Verworfen: Google Analytics (Cookies + Banner nötig), Umami Cloud (nur 6 Monate Verlauf), Plausible (kostet ca. 9 $/Monat).

### 3.6 Domain & E-Mail ✅ (10.–11.12.2026)

- [x] **Bei Tech-Media klären:** nur `info@hoferlebnis.at` (ca. 4 GB); Inhaberin laut nic.at Sandra Kothbauer
- [x] **Auth-Code** angefordert (kam 09.12., wurde nicht gebraucht: easyname hat die Domain bei der Bestellung übernommen)
- [x] ~~Export der alten Seite und Original-Logo~~ → Inhalte in `docs/inhalte-alte-website.md` gesichert, Logo liegt unter `public/uploads/logo.png`
- [x] Anbieter gewählt: **easyname Mail Business** (10 GB, `.at` 12 Monate inklusive, danach 35,90 €/Jahr). Codepun-Angebot (WordPress-Betreuung bzw. Domain+Mail 75 € netto) abgelehnt
- [x] DNS-Verwaltung kostenlos bei **Cloudflare** (Nameserver `jaime`/`may.ns.cloudflare.com`)
- [x] Neues Postfach `info@hoferlebnis.at` angelegt (Server `web8.wh20.easyname.systems`, IMAP 993 / SMTP 465 SSL)
- [x] Alte E-Mails mit Thunderbird ins neue Postfach kopiert
- [x] DNS gesetzt: MX `mx03`/`mx04.secure-mailgate.com`, A `mail-in`, SPF, DKIM (`cloudpit._domainkey`), DMARC `p=none`, `autoconfig`/`autodiscover`
- [x] Senden und Empfangen getestet (SPF/DKIM/DMARC PASS), Handy und PC von Mama umgestellt
- [ ] Ende Dezember: Tech-Media Bescheid geben, alte DNS-Einträge (`mail`, `*` → 23.88.26.198) und `ip4:23.88.26.198` im SPF entfernen (#60)

> **Wichtig:** Die Domain zieht erst um, wenn das neue Postfach bereit ist, sonst gehen E-Mails verloren. Die Anfrage an Tech-Media sollte **sofort** rausgehen, weil die Antwort dauern kann.

## 4. Seitenstruktur

```
/                       Startseite
/ueber-uns              Über uns (Familie, Hof, Tiere)
/angebote               Übersicht
  /angebote/erlebnisnachmittage
  /angebote/schule-am-bauernhof
  /angebote/kindergeburtstag
  /angebote/ausfluege
  /angebote/vermietung
/termine                Termine & Veranstaltungen (ersetzt "Aktuelles")
/anfahrt                Karte, Wegbeschreibung, Parken
/kontakt                Formular + Kontaktdaten
/impressum              NEU
/datenschutz            NEU
/admin                  Tina-Admin (nicht verlinkt, noindex)
```

- **301-Weiterleitungen** über die Cloudflare-Datei `_redirects`, für alle alten `index.php/...`-URLs (inkl. `/index.php/aktuelles` → `/termine`).
- Die Karte bei „Anfahrt“ lädt erst nach einem Klick (Datenschutz), alternativ OpenStreetMap.
- Eine eigene 404-Seite.

### 4.1 Projektstruktur

Siehe `README.md` (Abschnitte „Ordner“ und „Konventionen“). Code ist auf Englisch, alles Sichtbare auf Deutsch.

## 5. Admin-Ansicht – Anforderungen „Mama-tauglich“

- [ ] Login über `/admin` mit E-Mail + Passwort (Tina Cloud)
- [ ] **Visuelles Bearbeiten**: Der Admin sieht aus wie die Website, Text anklicken und ändern
- [ ] Nur sinnvolle Felder bearbeitbar (Überschrift, Text, Bild, Preis), **Layout ist geschützt**
- [ ] Bilder hochladen per Drag & Drop oder vom Handy. Bildbeschreibung ist Pflicht, Hinweis auf maximale Dateigröße (sehr große Fotos vorher verkleinern, Repo-Größe im Auge behalten)
- [x] **Termine**: Vorlage mit Titel, Datum, Uhrzeit, Ort/Treffpunkt, Text, Bild, „ausgebucht“-Haken; „Datum noch nicht fix“ mit Hinweistext (06.12.)
- [x] ~~**Fotos**: Alben anlegen, Bilder sortieren~~ → Seite „Fotos“ auf Wunsch der Familie entfernt (06.12., Datenschutz/Aufwand); Bilder nur noch bei den Angeboten
- [ ] **Einstellungen** an einer Stelle: Telefon, E-Mail, Adresse, Facebook-Link, **Logo**
- [ ] Feldbeschriftungen und Hilfetexte auf Deutsch (im Tina-Schema)
- [ ] Hinweis im Admin: „Nach dem Speichern ist die Änderung in ca. 1–2 Minuten online“
- [ ] Kurzanleitung für Mama (Doc mit Screenshots): „Text ändern“, „Bild tauschen“, „Termin eintragen“

## 6. Design-Abstimmung

**3 Design-Richtungen** als klickbare Entwürfe (Startseite + eine Angebotsseite, Desktop + Handy). Ich erstelle sie als Design-Entwürfe, die du direkt ansehen und kommentieren kannst:

| Option                     | Stil                                                            | Wirkung                                          |
| -------------------------- | --------------------------------------------------------------- | ------------------------------------------------ |
| A – „Warm & Natürlich“     | Erdtöne (Grün, Holz, Creme), große Hof-Fotos, runde Formen      | Gemütlich, bodenständig                          |
| B – „Modern & Klar“        | Viel Weißraum, kräftiges Grün als Akzent, Kartenlayout          | Professionell, auch für Vermietung/Fortbildungen |
| C – „Fröhlich & Verspielt“ | Hellere Farben, Illustrationen (Tiere, Traktor), Wellen-Trenner | Kinder- und Elternfokus                          |

Alle Entwürfe verwenden das **alte Logo** und die vorhandenen Fotos.

Ablauf: Entwürfe zeigen → Feedback → gewählte Richtung verfeinern → **Freigabe** → Design-Tokens (Farben, Schriften, Abstände) in Tailwind übernehmen.

## 7. Impressum & Datenschutz (neu)

Inhalt nach § 5 ECG und § 25 MedienG (Offenlegung), ggf. § 14 UGB. **Von der Familie zu liefern:**

- [x] Betreiber: Sandra und Josef Kothbauer, landwirtschaftlicher Betrieb (kein Firmenbuch, kein Gewerbe)
- [x] Anschrift, Telefon, E-Mail (`info@hoferlebnis.at`)
- [x] UID-Nummer: wird laut Familie nicht angegeben (05.12.); Firmenbuch: nicht eingetragen
- [x] Unternehmensgegenstand, Mitglied der Landwirtschaftskammer OÖ
- [x] Grundlegende Richtung der Website (Offenlegung MedienG)
- [x] Bildnachweise: alle Fotos vom Erlebnisbauernhof Schwarz; Einverständnis der Eltern bei Kinderfotos liegt laut Familie vor

Die Datenschutzerklärung beschreibt die tatsächlich genutzten Dienste: Cloudflare (Hosting), Tina Cloud (Admin), Forminit (Kontaktformular, Daten in Irland), Cloudflare Web Analytics (ohne Cookies), OpenStreetMap (Karte erst nach Klick), Google Maps (nur Link), Facebook-Link.

> Keine Rechtsberatung. Texte vor dem Livegang mit dem WKO/LK-Muster abgleichen oder prüfen lassen. **Fotos mit Kindern** nur mit schriftlichem Einverständnis der Eltern.

## 8. Entwicklungsumgebung

**Software** (per `setup.ps1`): Visual Studio Code, Git, Node.js (LTS), pnpm, GitHub CLI.

**VS-Code-Erweiterungen:**

| Erweiterung               | ID                                                                                      |
| ------------------------- | --------------------------------------------------------------------------------------- |
| Astro                     | `astro-build.astro-vscode`                                                              |
| Tailwind CSS IntelliSense | `bradlc.vscode-tailwindcss`                                                             |
| Prettier                  | `esbenp.prettier-vscode`                                                                |
| ESLint                    | `dbaeumer.vscode-eslint`                                                                |
| GitLens                   | `eamodio.gitlens`                                                                       |
| GitHub Pull Requests      | `github.vscode-pull-request-github`                                                     |
| Error Lens                | `usernamehw.errorlens`                                                                  |
| EditorConfig              | `editorconfig.editorconfig`                                                             |
| Rechtschreibung + Deutsch | `streetsidesoftware.code-spell-checker`, `streetsidesoftware.code-spell-checker-german` |
| MDX                       | `unifiedjs.vscode-mdx`                                                                  |
| Markdown All in One       | `yzhang.markdown-all-in-one`                                                            |

Ausführen (PowerShell im Projektordner):

```powershell
powershell -ExecutionPolicy Bypass -File .\setup.ps1
```

## 9. Umsetzung in Phasen

Weil es schnell gehen soll, laufen die Phasen teilweise **parallel**. Grobe Schätzung: **3–5 Wochen** bis live. Engpässe sind Tech-Media (nur für den Livegang), Fotos/Impressumsdaten und das Design-Feedback.

| Phase               | Läuft parallel zu    | Blockiert durch                   |
| ------------------- | -------------------- | --------------------------------- |
| 0 Setup             | 1, 2                 | –                                 |
| 1 Inhalte           | 0, 2                 | –                                 |
| 2 Design            | 0, 1                 | Feedback/Freigabe                 |
| 3 Website           | 4, 3.6               | Styling erst nach Design-Freigabe |
| 4 Admin             | 3                    | –                                 |
| 3.6 Domain & E-Mail | **alles, ab sofort** | Tech-Media                        |
| 5 Recht & Qualität  | –                    | Impressumsdaten                   |
| 6 Livegang          | –                    | Domain & E-Mail fertig            |

### Phase 0 – Setup ✅ (04.12.2026)

- [x] Astro-Projekt (TypeScript strict) + Tailwind + Prettier/ESLint + `.editorconfig` + `.nvmrc`
- [x] TinaCMS mit `@tinacms/astro` im **Local Mode**: Seiten, Angebote, Termine, Fotoalben, Einstellungen mit deutschen Labels, visuelles Bearbeiten über `<TinaIsland>`
- [x] Cloudflare-Adapter, `wrangler.jsonc`, `noindex` bis zum Livegang
- [x] `.gitignore`, `.vscode/extensions.json`, `README.md`, erster Commit
- [x] Repo nach `C:\git\HoferlebnisWebsite` klonen
- [x] `main`-Branch schützen (Ruleset „main schützen“)
- [x] Issues fürs Project-Board anlegen (`tools/issues-anlegen.ps1`, Liste in `docs/issues.json`)
- [ ] **Anfrage an Tech-Media senden** (Abschnitt 3.6)

### Phase 1 – Inhalte sammeln

- [x] Inhalte der alten Seite erfasst → `docs/inhalte-alte-website.md`, Entwürfe in `content/`
- [x] Alte Bilder gesichert (`tools/alte-bilder-sichern.ps1` → `alt/bilder/`)
- [ ] Neue eigene Fotos sammeln (alte Fotos sind nur ca. 530 px breit; neue Querformat-Fotos verbessern auch das Teilen-Vorschaubild)
- [x] Texte auf „du/ihr“ umschreiben, kürzer, klare Aufrufe („Jetzt anfragen“)
- [x] Impressumsdaten liefern (Abschnitt 7)
- [x] Alter und Dauer der Erlebnisnachmittage eingetragen („ab dem Kindergartenalter, Dauer ca. 2,5 Stunden“)

### Phase 2 – Design

- [x] 3 Entwürfe (A/B/C) erstellen und zeigen
- [x] Richtung **C – Fröhlich & Verspielt** gewählt
- [x] Design-Tokens in `src/styles/global.css` (`@theme`) übernommen, Schriften Baloo 2 + Nunito lokal

### Phase 3 – Website bauen

- [x] Cloudflare-Account anlegen, Worker mit dem Repo verbinden (Workers Builds), Vorschau-Builds für andere Branches aktivieren, `noindex` bis zum Livegang
- [x] Layout: Header mit Navigation (mobiles Menü), Footer mit Facebook-Link, 404-Seite
- [x] Komponenten: Hero, Angebots-Karten, Text+Bild, Galerie, Termin-Liste, Preisbox (optionales Preisfeld), Anfrage-Button. FAQ bewusst weggelassen (keine Inhalte dafür)
- [x] Alle Seiten aus Abschnitt 4
- [x] Kontaktformular mit Anfrage-Typ (Geburtstag / Schule / Vermietung / Ausflug / Sonstiges) + Wunschdatum. Zum Testen an eine private Adresse, später an `info@hoferlebnis.at`
- [x] SEO: Titel/Beschreibungen, Open Graph, `sitemap.xml`, strukturierte Daten (LocalBusiness + Events), `_redirects`
- [x] Besucherstatistik mit Cloudflare Web Analytics (aktiv, sobald `PUBLIC_CF_ANALYTICS_TOKEN` gesetzt ist). Cookie-Banner + GA4 entfernt
- [x] Nächtlicher Neu-Build (GitHub Action + Cloudflare Deploy Hook), damit vergangene Termine verschwinden
- [x] Barrierefreiheit: Kontraste, Alt-Texte, Tastaturbedienung (axe ohne Befund, Touch-Ziele ≥ 44 px, Review 05.12.)

### Phase 4 – Admin (TinaCMS)

- [x] Inhaltsmodelle: Seiten, Angebote, Termine, Fotoalben, Einstellungen (deutsche Labels)
- [x] Visuelles Bearbeiten (`tinaField`, `TinaIsland`) auf allen Seiten: Seiten, Angebote (Detail, Karten, Übersichts-Kopf), Termine, Fotos, Kopf-/Fußzeile
- [x] Tina-Cloud-Account, Projekt mit Repo verbunden, `TINA_CLIENT_ID` / `TINA_TOKEN` als Build-Variablen bei Cloudflare, Tina-App in der Bypass-Liste des Rulesets
- [x] **Am Ende (vor Livegang):** Mama in Tina Cloud einladen (app.tina.io → Projekt → Users → Invite; Gratis-Plan = 2 Benutzer)
- [x] **Am Ende:** Test mit Mama (06.12., alles selbstständig gelöst): 3 Aufgaben selbstständig lösen lassen (Text ändern, Termin anlegen, Foto hochladen), danach Probleme verbessern
- [x] ~~**Am Ende:** Kurzanleitung mit Screenshots schreiben~~ → nicht nötig, Gabriel hilft im Notfall

### Phase 5 – Recht & Qualität

- [ ] Impressum + Datenschutz mit echten Daten (✅ Betreiberdaten eingetragen, 05.12.; offen: Abgleich mit WKO/LK-Muster)
- [x] Cloudflare Web Analytics: Site angelegt, Token als Build-Variable `PUBLIC_CF_ANALYTICS_TOKEN` gesetzt (05.12., zählt). Zum Livegang Hostname auf `www.hoferlebnis.at` ändern (Phase 6)
- [ ] Lighthouse-Check (Ziel 90+), Test auf Handy/Tablet (✅ 05.12.: Leistung, Barrierefreiheit, Best Practices 100 auf Handy und Desktop; SEO 100 mit `PUBLIC_LIVE=true`, vorher absichtlich gesperrt. Offen: Test auf echtem Handy/Tablet)
- [ ] Formular-Test, Statistik-Test, Links + Weiterleitungen prüfen (✅ 05.12.: Statistik zählt, 73 interne Adressen ohne Fehler, alte `index.php`-Adressen leiten mit 301 weiter. Offen: Formular-Test mit echter Hof-Adresse zum Livegang)
- [ ] **Abhängigkeiten überwachen** (✅ `dependabot.yml` + wöchentliche `pnpm audit`-Action im Repo; offen: Gabriel schaltet die Alerts in den Einstellungen ein): GitHub Dependabot einschalten (Repo → Settings → Advanced Security: „Dependabot alerts“ + „Dependabot security updates“). Dazu `.github/dependabot.yml`: wöchentliche, gruppierte Update-PRs für npm/pnpm und GitHub Actions. Sicherheitswarnungen kommen per Mail an Gabriel, jedes Update läuft als PR mit Cloudflare-Vorschau. Optional zusätzlich eine wöchentliche GitHub Action mit `pnpm audit`, die bei Funden fehlschlägt (GitHub schickt dann eine Mail)

### Phase 6 – Livegang ✅ (10.12.2026)

- [x] Voraussetzung: Domain im eigenen Account, E-Mail läuft beim neuen Anbieter
- [x] Cloudflare Web Analytics: Hostname auf `www.hoferlebnis.at` geändert (Token unverändert)
- [x] `hoferlebnis.at` und `www.hoferlebnis.at` als Custom Domains am Worker, Always Use HTTPS, Redirect Rule `https://hoferlebnis.at/*` → `https://www.hoferlebnis.at/${1}` (301)
- [x] `PUBLIC_LIVE=true` gesetzt (kein `noindex`, `robots.txt` frei)
- [x] Tina Cloud: Site URL `https://www.hoferlebnis.at` ergänzt, Bearbeiten auf www getestet
- [x] Forminit: Benachrichtigung an `info@hoferlebnis.at`, Redirect `/kontakt/danke/`, erlaubte Domain www, Test erfolgreich
- [ ] Alte Joomla-Seite abschalten → macht Tech-Media Ende Dezember (Inhalte gesichert, #60)
- [x] Google Search Console (Domain-Property über Cloudflare bestätigt), Sitemap eingereicht
- [x] **Mail, wenn die Website ausfällt:** Better Stack eingerichtet (05.12.): Monitor „Hoferlebnis Website“, Stichwort `Erlebnisbauernhof`, GET, alle 3 Minuten, Europa + Nordamerika, Mail an Gabriel. Ablauf von SSL/Domain nur im Bezahl-Plan (nicht genutzt; Cloudflare erneuert SSL automatisch)
- [x] **Better Stack: Monitor-URL** auf `https://www.hoferlebnis.at/` umgestellt
- [x] Weiterleitungen der alten Adressen ohne Zwischensprung (#58), Startseite zeigt Angebote wie `/angebote` (#59)

### Danach

- Mama pflegt Inhalte selbst, Gabriel macht Technik-Updates: Dependabot-PRs prüfen und mergen (Vorschau-Link ansehen), größere Updates ca. vierteljährlich (`pnpm update`)
- Ausfall-Mails vom Uptime-Dienst ernst nehmen: zuerst Cloudflare-Status und letzten Build prüfen, notfalls in Cloudflare auf das vorige Deployment zurückrollen
- Neues Logo: einfach im Admin unter „Einstellungen“ tauschen
- Optional später: Online-Terminanfrage/Kalender, Instagram, Gutscheine

## 10. Noch offen

| #   | Frage / TODO                                                                             | Wer     | Blockiert            |
| --- | ---------------------------------------------------------------------------------------- | ------- | -------------------- |
| 1   | ~~Tech-Media: Postfächer, Inhaber, Auth-Code~~ → erledigt; Abschluss Ende Dezember (#60) | Gabriel | –                    |
| 2   | ~~Anbieter für Domain + E-Mail~~ → easyname Mail Business                                | Gabriel | –                    |
| 3   | ~~Impressumsdaten~~ → eingetragen (05.12.)                                               | Familie | –                    |
| 4   | Neue Fotos (Einverständnis bei Kinderfotos liegt vor)                                    | Familie | – (alte Fotos gehen) |
| 8   | ~~Alter und Dauer der Erlebnisnachmittage~~ → eingetragen                                | Familie | –                    |
| 6   | ~~Formular-Dienst auswählen~~ → Forminit                                                 | Gabriel | Phase 3              |
| 7   | ~~Kindergeburtstag~~ → bleibt „mit Hinweis“ (05.12.), steht nicht im Anfrage-Formular    | Gabriel | –                    |
