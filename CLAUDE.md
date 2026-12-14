# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stand des Repos

Noch kein Code, keine Build-/Test-/Lint-Tooling. Das Repo enthält bisher nur Projektnotizen ([Notizen.md](Notizen.md), Deutsch) und einen leeren Ordner `Radwerk_Mitte/`, der vermutlich die neue Website aufnehmen soll. Sobald Code und Tooling existieren, diese Datei um Build-/Test-Befehle und Architektur ergänzen.

## Projekt

Neue Website für **Radwerk** (lokaler Fahrradladen, Selbstbild "das nette Radwerk"), entstanden im Rahmen einer KI-Fortbildung. Arbeitssprache der Notizen ist Deutsch; Antworten und Texte für die Seite auf Deutsch verfassen.

Rahmenbedingungen aus [Notizen.md](Notizen.md), die Entscheidungen beeinflussen:

- **Hauptziel:** B2B-Neukunden gewinnen (Dienstradleasing für Firmen, Kliniken, Kommunen), ohne B2C-Kund:innen zu verlieren. Design moderner/frischer, aber lokale, persönliche Identität erhalten. Bestehende Funktionen dürfen nicht verschwinden.
- **Muss-Inhalte:** B2B-Unterseite (Dienstradleasing, Kosten, Wartung/Jobleasing; stufenweise ausrollbar) und Anbindung des bestehenden **externen B2C-Shops** (läuft über ein externes Tool, nicht neu bauen).
- **Keine konkreten B2B-Preise** auf der Seite: B2B ist nicht standardisiert, Rabattspielraum soll erhalten bleiben.
- **Budget/Termin:** 6.000 €, Abschluss Ende Q1, gilt nur für die erste Ausbaustufe, also Umfang klein halten.
- **Abnahme:** Merle entscheidet, in Abstimmung mit ihrem Vater. Abnahmekriterien sind noch nicht definiert.

## Verbindliche Vorgaben

- Halte dich an [Radwerk_Mitte/PRD.md](Radwerk_Mitte/PRD.md), [Radwerk_Mitte/tech-spec.md](Radwerk_Mitte/tech-spec.md) und [Radwerk_Mitte/design.md](Radwerk_Mitte/design.md).
- Reines HTML, CSS und JavaScript, eine `index.html`, kein Build-Schritt.

## Offene Punkte (nicht eigenmächtig annehmen)

Systemanbindungen (Bestellung, CRM), konkrete Inhalte der B2B-Unterseite, Pflege der Seite nach Launch, technische Abnahmekriterien und Umgang mit B2B-Preisangaben sind ungeklärt. Bei Bedarf nachfragen, statt Annahmen in Code oder Texte einzubauen.
