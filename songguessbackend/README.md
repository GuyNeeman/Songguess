# Songguess Backend (Express)

## Starten

```bash
npm install
npm run dev
```

Server: http://localhost:3000

## Struktur

```
src/
  server.js                      Startpunkt
  routes/songs.js                Routen für /api/songs
  controllers/songsController.js Logik
  data/songs.js                  Beispieldaten
```

## Endpoints

| Methode | Pfad                 | Beschreibung                  |
|---------|----------------------|-------------------------------|
| GET     | /api/health          | Test, ob Server läuft         |
| GET     | /api/songs           | Alle Songs                    |
| GET     | /api/songs/random    | Zufälliger Song               |
| GET     | /api/songs/:id       | Ein Song                      |
| POST    | /api/songs/:id/guess | Body `{ "guess": "..." }`     |
