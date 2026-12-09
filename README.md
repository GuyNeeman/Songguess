# Songguess

Browserbasiertes Musik-Ratespiel. Du hörst einen kurzen Ausschnitt eines Songs und rätst den Titel. Mit jeder Stufe wird der Ausschnitt länger.

Schulprojekt im Modul i-ch 306 «IT-Kleinprojekt abwickeln» (BBW Winterthur), Gruppe 4. Stand: in Entwicklung.

## Technik (geplant)

| Teil | Technik |
|---|---|
| Frontend | React (mit Vite), Web Audio API |
| Backend | Node.js mit Express (REST-Schnittstelle) |
| Daten | `songs.json` (Titel, Interpret, Clip-Quelle, Lizenz) |
| Hosting | kostenloses Hosting für Frontend und Backend |

Hinweis: Das Backend ist gegenüber Projektauftrag 1.1 eine Umfangsänderung und wird über einen Change Request beantragt. Bis zum Entscheid der Auftraggeberin gilt der Projektauftrag 1.1.

## Funktionen

Muss (geplant bis 17.01.2027):

- Clip in fünf Stufen abspielen
- Songtitel eingeben, mit Autocomplete und Rückmeldung richtig/falsch
- Schwierigkeitsgrad Medium mit Punktevergabe
- Song-Datenbank mit mindestens 20 Songs
- Öffentlich erreichbar über kostenloses Hosting

Kann (nur wenn Zeit bleibt): Schwierigkeitsgrade Easy, Hard und Impossible, 50 Songs.

## Schnittstelle (Entwurf)

| Methode | Pfad | Zweck |
|---|---|---|
| GET | `/api/songs/random` | zufälligen Song wählen (ohne Titel) |
| GET | `/api/songs/:id/clip?stufe=1..5` | Clip der gewünschten Stufe |
| GET | `/api/songs/titles` | Titelliste für das Autocomplete |
| POST | `/api/songs/:id/guess` | Antwort prüfen, Punkte berechnen |

Die Antwort steht nur im Backend und nicht im Browser.

## Starten

Noch nichts zu starten. Sobald der Code im Repository liegt:

```
cd backend && npm install && npm start      # Server auf Port 3000
cd frontend && npm install && npm run dev   # Entwicklungsserver
```

## Geplante Struktur

```
frontend/       React-App
backend/        Express-Server, Routen, Songlogik
backend/data/   songs.json
backend/audio/  Song-Ausschnitte
```

## Rollen

| Rolle | Aufgabe |
|---|---|
| Projektleitung | Plan, Steuerung, Ratefunktion, Oberfläche |
| Mitglied 2 | Clip-Engine, Punktevergabe |
| Mitglied 3 | Song-Datenbank, Hosting, Test |

## Termine

| Datum | Meilenstein |
|---|---|
| 20.12.2026 | Clip-Engine läuft |
| 10.01.2027 | Raten und Punkte fertig |
| 17.01.2027 | Spiel geliefert |
| 20.01.2027 | Abnahme |

## Hinweise

- Audio nur mit frei nutzbaren oder eigenen Test-Clips. Quelle und Lizenz stehen in `songs.json`.
- Teile des Codes können mit KI-Hilfe entstanden sein. Das ist im Dossier unter «Hilfsmittel» deklariert.