# Design – Neue Website Radwerk (erste Ausbaustufe)

Quellen: [PRD.md](PRD.md), [tech-spec.md](tech-spec.md)

Status: **Vorschlag zur Freigabe durch Merle.** Es gibt noch kein Logo, keine Farbvorgaben und keine Schriftvorgaben (siehe Offene Fragen). Alle Werte unten sind Startwerte, die über CSS-Variablen an einer Stelle änderbar sind.

## 1. Leitidee

"Das nette Radwerk": modern und frisch, aber lokal, persönlich und nahbar. Die Seite soll nach einem Laden mit Menschen aussehen, nicht nach einem Konzern.

- **Zwei Einstiege, ein Auftritt:** Privat- und Firmenkund:innen finden ihren Weg von der Startseite aus. Das Design ist für beide gleich, nur die Ansprache wechselt.
- **B2B wirkt professionell, nicht kühl.** Klare Struktur, wenig Fachjargon, Gesichter statt Stockfotos.
- **Persönlich vor poliert:** echte Fotos vom Team, Werkstatt und Ort. Keine generischen Bilder.

## 2. Designprinzipien

1. Ruhig und aufgeräumt: viel Weißraum, eine Aussage pro Block.
2. Menschen zeigen: Team, Hände in der Werkstatt, echte Räder.
3. Ein klarer nächster Schritt pro Abschnitt (Button).
4. Kein Preisdruck: Kosten werden erklärt, nie als Zahl beworben (siehe tech-spec, Regel 1).
5. Barrierefrei und schnell: lesbar auf dem Smartphone, kein überflüssiger Effekt.

## 3. Farben (Vorschlag)

| Variable | Wert | Verwendung |
|---|---|---|
| `--color-bg` | `#fafaf7` | Seitenhintergrund (warmes Weiß) |
| `--color-surface` | `#ffffff` | Karten, Formulare |
| `--color-text` | `#1f2a2e` | Fließtext (dunkles Blaugrau) |
| `--color-text-muted` | `#55656b` | Nebentext |
| `--color-primary` | `#1f6f5c` | Hauptfarbe, Buttons, Links (Tannengrün) |
| `--color-primary-dark` | `#175546` | Hover, aktive Zustände |
| `--color-accent` | `#f2a93b` | Hervorhebungen, kleine Akzente (Sonnengelb) |
| `--color-line` | `#e3e6e1` | Trennlinien, Rahmen |

Regeln:
- Text auf Hintergrund und Buttons erreicht mindestens Kontrast WCAG AA (4,5:1). Die Akzentfarbe nie als Textfarbe auf Weiß verwenden.
- Maximal eine Hauptfarbe plus ein Akzent. Der Akzent ist sparsam gesetzt.
- Ein dunkler Modus ist in Stufe 1 nicht vorgesehen.

## 4. Typografie (Vorschlag)

- Schriften lokal als WOFF2 eingebunden (keine Google Fonts, siehe tech-spec).
- **Nur eine Schrift: Jost** (frei, SIL Open Font License, lokal als WOFF2 in `fonts/`), für Überschriften und Fließtext.
- Vorbild ist "Enrich Bingo" von deezy.com (geometrische Großbuchstaben). Jost ist eine ähnliche, frei nutzbare Ersatzschrift. Überschriften und Logo sind in Großbuchstaben mit leichtem Buchstabenabstand gesetzt, der Fließtext normal.
- Fallback: `system-ui, sans-serif`.
- Unterschiede zwischen Überschrift und Text entstehen über Größe, Gewicht (400/500/700) und Farbe.

| Element | Mobil | Desktop |
|---|---|---|
| `h1` | 2 rem | 3 rem |
| `h2` | 1,5 rem | 2 rem |
| `h3` | 1,25 rem | 1,5 rem |
| Fließtext | 1 rem (16 px) | 1,125 rem |

Zeilenhöhe 1,5 bis 1,6, Zeilenlänge im Fließtext maximal ca. 70 Zeichen. Überschriften linksbündig, keine Blocksatz-Absätze.

## 5. Raster und Abstände

- Maximale Inhaltsbreite 1120 px, zentriert, seitlicher Rand mindestens 1 rem.
- Mobile first, Breakpoints bei 600 px und 960 px (wie tech-spec).
- Abstandsskala als Variablen: 0,5 / 1 / 1,5 / 2 / 3 / 5 rem. Abschnitte trennen mit 3 bis 5 rem vertikalem Abstand.
- Ecken weich gerundet (`--radius: 12px`), Schatten dezent. Keine harten Kanten, keine starken Verläufe.

## 6. Komponenten

**Kopfbereich**
- Logo links, Menü rechts: Start, Für Unternehmen, Shop, Kontakt.
- Mobil: Menü-Knopf, einfache aufklappende Liste.
- "Shop" führt zum externen Tool und ist als externer Link erkennbar (kleines Pfeil-Symbol).

**Hero (Startseite)**
- Kurzer, warmer Satz plus echtes Foto (Team oder Laden).
- Darunter **zwei gleich große Einstiege:** "Ihr Freizeit-Rad" (führt zu Shop/Leistungen) und "Ihr Rad zur Arbeit" (führt zu `#/b2b`). Beide gleich groß und gleich prominent.

**Buttons**
- Primär: gefüllt in `--color-primary`, weiße Schrift. Sekundär: Umrandung in `--color-primary`.
- Mindestgröße 44 × 44 px, klarer Fokusrahmen, deutsche, handlungsorientierte Beschriftung ("Anfrage senden", "Zum Shop").

**Karten**
- Weiße Fläche, Rahmen `--color-line`, Radius 12 px, innen 1,5 rem. Für Leistungen, B2B-Bausteine und Teamvorstellung.

**Team/Personen**
- Foto, Vorname, kurze Rolle und ein persönlicher Satz. Zeigt die Menschen hinter Radwerk (Kerninhalt für B2C und lokale Verbundenheit bei B2B).

**B2B-Ansicht**
- Einleitung, dann Blöcke als Karten oder Abschnitte: Dienstradleasing, Kosten, Wartung/Jobleasing, Anfrage.
- Block "Kosten": Bestandteile und Ablauf erklärt, Hinweis "Konditionen auf Anfrage". Keine Zahlen.
- Abschluss immer mit Kontakt-/Anfrageblock.
- Aufbau als wiederholbare Blöcke, damit spätere Stufen Blöcke ergänzen können (siehe tech-spec, Abschnitt 3).

**Formular**
- Beschriftungen sichtbar über dem Feld (nicht nur Platzhalter), Fehlermeldungen in Klartext direkt am Feld.

**Fußbereich**
- Adresse, Öffnungszeiten, Kontakt, Impressum, Datenschutz.

## 7. Bilder

- Echte Fotos: Team, Werkstatt, Laden, Räder, Kund:innen bei Übergabe (mit Einwilligung).
- Für B2B zusätzlich: Räder im Alltag von Beschäftigten (Klinik, Büro, Verwaltung), soweit Fotos verfügbar sind.
- Einheitlicher Look: ähnliche Farbstimmung, gleiche Seitenverhältnisse (z. B. 3:2 und 1:1).
- Format WebP/JPG, maximal ca. 200 KB je Datei, Alternativtext immer gepflegt.
- Icons: schlichte Linien-Icons als lokale SVG, einheitliche Strichstärke.

## 8. Ton und Texte

- Deutsch, freundlich, direkt, kurze Sätze. Ansprache (du/Sie) einheitlich, sobald entschieden.
- B2C: persönlich und herzlich. B2B: sachlich und verbindlich, aber nicht steif.
- Keine Preisversprechen im B2B-Bereich, keine Fachbegriffe ohne Erklärung.

## 9. Bewegung

- Zurückhaltend: sanfte Übergänge (150 bis 250 ms) bei Hover, Menü und Ansichtswechsel.
- Keine automatisch laufenden Animationen oder Karussells.
- `prefers-reduced-motion` wird beachtet.

## 10. Barrierefreiheit

- Kontrast mindestens WCAG AA, sichtbarer Fokus, vollständige Tastaturbedienung.
- Interaktive Flächen mindestens 44 × 44 px.
- Information nie nur über Farbe vermitteln.
- Ansichtswechsel setzt den Fokus auf die `h1` (siehe tech-spec).

## 11. Abgrenzung

- Kein Redesign des externen B2C-Shops, nur der Link auf der Seite.
- Keine Corporate-Anmutung, die die lokale Identität verdrängt.
- Alle bestehenden Funktionen bleiben erhalten (Gegenprüfliste, siehe PRD).

## 12. Offene Fragen

1. **Marke:** Gibt es bereits ein Logo, Farben und Schriften des Radwerks? Dann ersetzen sie die Vorschläge in Abschnitt 3 und 4.
2. **Fotos:** Welches Bildmaterial (Team, Laden, Werkstatt) ist vorhanden, was muss neu entstehen, und gibt es Einwilligungen?
3. **Freigabe:** In welcher Form sieht Merle das Design vor der Umsetzung (Skizze, klickbarer Entwurf, fertige Seite)? Wie viele Korrekturrunden sind im Budget?
4. **Ansprache:** Du oder Sie, getrennt für B2C und B2B oder einheitlich?
5. **Stimmung:** Welche Webseiten gefallen Merle und ihrem Vater, und welche nicht? Das schärft "moderner/frischer".
6. **Teamvorstellung:** Wer soll mit Foto und Namen auf die Seite, und wie viel Persönliches ist gewünscht?
7. **B2B-Referenzen:** Dürfen Firmen oder Kliniken als Referenz genannt werden (Logos, Zitate)? Wenn nein, entfällt dieser Baustein.
8. **Weitere Standorte (Göttingen):** Soll das Design schon Platz für mehrere Filialen lassen?
