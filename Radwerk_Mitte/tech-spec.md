# Tech-Spec – Neue Website Radwerk (erste Ausbaustufe)

Quelle: [PRD.md](PRD.md)

## 1. Technik-Rahmen

- Reines **HTML, CSS und JavaScript**. Kein Build-Schritt, kein Framework, kein npm, keine Abhängigkeiten zur Laufzeit.
- **Eine `index.html`** enthält die gesamte Seite. Die B2B-Unterseite ist eine zweite Ansicht (`<section>`) in derselben Datei, kein eigenes HTML-Dokument (siehe 3).
- Auslieferung als statische Dateien. Jeder einfache Webspace reicht. Lokal reicht Doppelklick auf `index.html`.
- Schriften, Bilder und Icons liegen lokal im Projekt (keine CDN-Einbindung, wegen Datenschutz/DSGVO).
- Der B2C-Shop wird **nur verlinkt**, nicht eingebettet und nicht nachgebaut.

## 2. Dateien

```
Radwerk_Mitte/
├── index.html          Seite: Kopf, Startseite, B2B-Ansicht, Fuß
├── css/
│   └── style.css       Alle Styles (Variablen, Layout, Komponenten)
├── js/
│   └── main.js         Ansichtswechsel, Menü, Anfrage-Formular
├── img/                Fotos (WebP/JPG), Logo (SVG)
├── fonts/              Lokale Schriften (WOFF2)
├── PRD.md
├── protokoll.md
└── tech-spec.md
```

Impressum und Datenschutz sind in Stufe 1 ebenfalls Ansichten in `index.html` (`#/impressum`, `#/datenschutz`), sofern keine Pflicht für eigene URLs besteht. **[offen, siehe Frage 7]**

## 3. Aufbau der Seite

Ein Seitenkopf und Seitenfuß, dazwischen genau eine sichtbare Ansicht. Der Wechsel läuft über den URL-Hash, damit Zurück-Button, Lesezeichen und Links auf die B2B-Ansicht funktionieren.

| Hash | Ansicht (`<section id=…>`) | Inhalt |
|---|---|---|
| `#/` (Standard) | `view-start` | Zwei gleichwertige Einstiege (Privat / Unternehmen), Team und Ort ("das nette Radwerk"), Leistungen, Shop-Link, Kontakt/Öffnungszeiten |
| `#/b2b` | `view-b2b` | Dienstradleasing, Kosten (ohne Preise), Wartung/Jobleasing, Anfrage |
| `#/impressum`, `#/datenschutz` | `view-impressum`, `view-datenschutz` | Pflichtangaben |

Seitenkopf: Logo, Menü (Start, Für Unternehmen, Shop, Kontakt). Der Shop-Link öffnet das externe Tool.

Erweiterbarkeit der B2B-Ansicht: Jeder Inhaltsblock ist ein eigener `<section class="b2b-block" id="b2b-…">`. Spätere Stufen fügen Blöcke hinzu und tragen sie in die B2B-Navigation ein. Bestehende Blöcke bleiben unverändert.

### Ohne JavaScript

Ohne JS zeigt `index.html` alle Ansichten untereinander (Standardzustand). JS blendet beim Start alle bis auf die aktive Ansicht aus. So bleiben Inhalte für Suchmaschinen und bei Skriptfehlern lesbar.

## 4. Technische Umsetzung

**HTML**
- Semantische Elemente (`header`, `nav`, `main`, `section`, `footer`), eine `h1` pro Ansicht, sinnvolle Überschriftenhierarchie.
- `lang="de"`, `meta viewport`, `title` und `meta description` je Ansicht (JS setzt `document.title` beim Wechsel).
- Bilder mit `alt`, `width`/`height` und `loading="lazy"` (außer oberhalb der Falz).

**CSS**
- Eine Datei, CSS-Variablen in `:root` für Farben, Abstände, Schriftgrößen. So lässt sich das Design an einer Stelle anpassen.
- Mobile first, Breakpoints per `min-width` (ca. 600 px, 960 px). Layout mit Flexbox/Grid.
- Klassennamen nach einfachem BEM (`.card`, `.card__title`, `.card--b2b`).
- Sichtbarer Fokusrahmen, Kontrast mindestens WCAG AA, `prefers-reduced-motion` beachten.

**JavaScript**
- Eine Datei, Vanilla JS, ohne Module-Bundler. Einbindung mit `<script src="js/main.js" defer>`.
- Aufgaben: (1) Hash-Router (`hashchange`, Fokus auf `h1` der neuen Ansicht, Scroll nach oben), (2) mobiles Menü, (3) Validierung und Versand des Anfrageformulars.
- Kein Tracking und keine Cookies in Stufe 1. **[offen, siehe Frage 4]**

**Anfrageformular (B2B)**
- Felder: Name, Organisation, E-Mail, Telefon (optional), Nachricht, Einwilligung Datenschutz.
- Ohne Backend ist nur `mailto:` oder ein externer Formulardienst möglich. Entscheidung offen (Frage 1). Bis dahin: gut sichtbarer Kontaktblock mit E-Mail und Telefon.

## 5. Regeln

**Inhalt**
1. Auf der ganzen Seite stehen **keine konkreten B2B-Preise**. Kosten werden erklärt (Bestandteile, Ablauf, Steuervorteil als Prinzip), Preisfragen laufen über "Auf Anfrage". **[Formulierung offen, Frage 3]**
2. Texte auf Deutsch, du/Sie einheitlich **[offen, Frage 8]**, Ton persönlich und freundlich.
3. Keine Platzhaltertexte (Lorem ipsum, "TODO") im Stand der Abnahme.
4. Alle Funktionen der Altseite bleiben erhalten. Grundlage ist die Gegenprüfliste (Kriterium im PRD).

**Technik**
5. Kein Build-Schritt: Was im Repo liegt, ist, was online geht.
6. Keine externen Ressourcen zur Laufzeit außer dem verlinkten Shop (keine CDNs, Google Fonts, Einbettungen von Drittanbietern).
7. Keine Frameworks und keine Bibliotheken. Braucht eine Funktion eine, wird das vorher abgestimmt.
8. Interne Links funktionieren per Hash, externe Links zum Shop mit `rel="noopener"`.
9. Bilder maximal ca. 200 KB je Datei, WebP bevorzugt.
10. Keine Anbindung an Bestellung/CRM in Stufe 1.

**Qualität (Zielwerte vorläufig, bis technische Abnahmekriterien festgelegt sind)**
11. Nutzbar auf Smartphone (ab 360 px Breite), Tablet und Desktop, jeweils aktuelle Versionen von Chrome, Firefox, Safari, Edge.
12. Tastaturbedienbar, Bilder mit Alternativtext, ausreichender Kontrast.
13. Lighthouse-Richtwerte: Performance, Accessibility, SEO jeweils ≥ 90.

**Arbeitsweise**
14. Änderungen per Git, kleine Commits, Dokumentation in Deutsch.
15. Umfang klein halten: Alles, was nicht im PRD steht, gehört in spätere Stufen.

## 6. Abnahme-Prüfung (technisch)

- [ ] `index.html` lädt ohne Konsolenfehler, alle Hash-Ansichten erreichbar.
- [ ] Alle Links geprüft, Shop-Link öffnet das externe Tool.
- [ ] Prüfung auf 360 px, 768 px, 1280 px Breite.
- [ ] Suche nach "€" und Preisangaben in der B2B-Ansicht ergibt keine B2B-Preise.
- [ ] Impressum und Datenschutz vorhanden.
- [ ] Lighthouse-Lauf dokumentiert.

## 7. Offene Fragen

Aus dem Protokoll/PRD (unverändert offen):

1. **Anfrage-Weg:** Wie kommt die B2B-Anfrage an (E-Mail/`mailto:`, externer Formulardienst, Telefon)? Wer bearbeitet sie? Kein Backend vorgesehen.
2. **Systemanbindung:** Bestellung und CRM, ja/nein, in welcher Form? Annahme bis zur Klärung: nein.
3. **B2B-Preise:** Wie wird "keine Preise" formuliert ("auf Anfrage", Beispielrechnung ohne Zahlen, Richtwerte)?
4. **Technische Abnahmekriterien:** Ladezeit, Browser, Barrierefreiheit, Datenschutz. Sind die Richtwerte in Regel 11 bis 13 so akzeptabel? Wird Tracking/Statistik gebraucht (Erfolgsmessung nach 6 Monaten)? Dann wären Cookie-Banner und ggf. ein Analyse-Tool nötig.
5. **B2B-Inhalte und Stufen:** Welche Inhalte genau, und was kommt in Stufe 1 gegenüber späteren Stufen? Wer liefert die Texte und Fotos?
6. **Pflege nach Launch:** Wer ändert Inhalte (Öffnungszeiten, Team, B2B-Texte)? Wenn Nicht-Entwickler:innen pflegen, ist reines HTML eine Hürde. Dann braucht es eine einfache Anleitung oder ein CMS in einer späteren Stufe.
7. **Hosting und Domain:** Wo wird die Seite gehostet, wer hat Zugang, bleibt die bisherige Domain? Brauchen Impressum/Datenschutz eigene URLs (dann zusätzliche HTML-Dateien trotz "eine index.html")?
8. **Ansprache und Marke:** Du oder Sie? Gibt es Logo, Farben, Schriften und Fotos vom Team, oder müssen sie erstellt werden?
9. **Altseite:** Welche Funktionen hat sie genau (Gegenprüfliste)? Müssen alte URLs weiterleiten (SEO)?
10. **Shop:** Welche URL hat der externe Shop, und darf er in demselben Tab öffnen?
11. **Erfolgsmaß:** Zielwerte (SMART) für B2B-Anfragen/Kunden.
12. **Wissenstransfer/Vision:** Purpose-Lücke und Weitergabe personengebundenen Wissens (kein Einfluss auf Technik, aber für Texte zum Team relevant).

Neu aus der Technikentscheidung:

13. **Eine Datei vs. mehrere Dateien:** Dieses Dokument legt `index.html` plus `css/style.css` und `js/main.js` fest. Soll alles (CSS und JS) in die `index.html` eingebettet werden? Das wäre einfacher zu übergeben, aber schwerer zu pflegen.
14. **B2B-Unterseite als Hash-Ansicht:** Ist eine eigene URL für die B2B-Seite (z. B. `/b2b.html`) für Werbung/Suchmaschinen wichtig? Hash-Ansichten sind für SEO schwächer.
15. **Weitere Filialen (Göttingen):** Laut PRD nicht Teil der Stufe 1. Soll die Struktur sie später schon vorsehen?
