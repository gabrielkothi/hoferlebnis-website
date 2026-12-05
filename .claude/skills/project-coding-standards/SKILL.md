
---
name: project-coding-standards
description: Verbindlicher Coding- und Architekturstandard für dieses Astro-, TypeScript-, Tailwind-, TinaCMS- und Cloudflare-Projekt. Bei jeder Programmieraufgabe, Codeänderung, Fehlerbehebung, Implementierung, Refaktorierung, Konfigurationsänderung und Code-Review anwenden.
---

# Project Coding Standards

Dieser Skill ergänzt die verbindliche CLAUDE.md.

## Pflicht vor jeder Implementierung

1. Berücksichtige die Regeln aus der Root-CLAUDE.md.
2. Untersuche die betroffenen Dateien.
3. Prüfe bestehende Implementierung und Abhängigkeiten.
4. Ermittle die tatsächlich installierten Paketversionen.
5. Prüfe, welche bestehenden Komponenten und Funktionen wiederverwendet werden können.
6. Wähle die kleinste saubere Lösung.

## Technische Standards

- Astro ist das primäre Framework der öffentlichen Website.
- TypeScript ist die bevorzugte Sprache für Anwendungslogik.
- Tailwind CSS 4 ist das primäre Styling-System.
- React ist ausschließlich für TinaCMS vorgesehen.
- TinaCMS verwaltet redaktionelle Inhalte.
- Cloudflare Workers ist die Hosting-Plattform.
- Sharp übernimmt die Bildoptimierung.
- Python bleibt auf externe Tests beschränkt.
- pnpm ist der verbindliche Paketmanager.

Verwende keine alternative Technologie ohne nachvollziehbaren Grund und ausdrückliche Zustimmung bei Architekturänderungen.

## Qualitätsanforderungen

Jede Änderung muss folgende Kriterien erfüllen:

- Typensicher
- Wartbar
- Sicher
- Semantisch korrekt
- Responsiv
- Barrierefrei
- Performancebewusst
- Mit der vorhandenen Architektur kompatibel

Vermeide unnötige Abhängigkeiten, doppelte Implementierungen und unnötiges JavaScript.

## Arbeitsablauf

### Analyse

Verstehe zuerst das Problem und die bestehende Implementierung.

### Planung

Identifiziere betroffene Dateien, Abhängigkeiten und Risiken.

### Umsetzung

Implementiere die Änderung nach den Projektstandards. Ändere nur, was notwendig ist.

### Qualitätskontrolle

Führe passende Prüfungen aus:

- ESLint
- Prettier
- astro check
- TypeScript
- Build
- Relevante Funktionstests
- Accessibility-Prüfungen bei UI-Änderungen

Verwende ausschließlich tatsächlich vorhandene Projektbefehle.

### Abschluss

Berichte über Änderungen, betroffene Dateien, ausgeführte Tests und noch offene Probleme.

## Besondere Vorsicht

Vor Änderungen an folgenden Bereichen besonders sorgfältig prüfen:

- Astro-Konfiguration
- Cloudflare-Adapter
- Wrangler-Konfiguration
- TinaCMS-Schemas
- Content-Strukturen
- Bildverarbeitungsintegration
- Security Headers
- CSP und HSTS
- GitHub Actions
- Deployment-Konfiguration

Keine destruktiven Änderungen, Datenmigrationen, Secrets-Änderungen oder Architekturwechsel ohne entsprechende Berechtigung.

## Entscheidungsregel

Wenn eine Lösung mehrere Möglichkeiten bietet, bevorzuge:

1. Die vorhandene Projektarchitektur.
2. Die offizielle API der eingesetzten Technologie.
3. Die einfachste wartbare Implementierung.
4. Die sicherste Lösung.
5. Die performanteste Lösung ohne unnötige Komplexität.

Erfinde keine Funktionen oder APIs. Prüfe technische Unsicherheiten anhand der offiziellen Dokumentation.
