import songs from '../data/songs.js';

// Alle Songs zurückgeben
export function getAllSongs(req, res) {
  res.json(songs);
}

// Einen zufälligen Song zurückgeben
export function getRandomSong(req, res) {
  const index = Math.floor(Math.random() * songs.length);
  res.json(songs[index]);
}

// Einen Song anhand der ID zurückgeben
export function getSongById(req, res) {
  const id = Number(req.params.id);
  const song = songs.find((s) => s.id === id);

  if (!song) {
    res.status(404).json({ error: 'Song nicht gefunden' });
    return;
  }

  res.json(song);
}

// Prüfen, ob der geratene Titel stimmt
export function guessSong(req, res) {
  const id = Number(req.params.id);
  const song = songs.find((s) => s.id === id);

  if (!song) {
    res.status(404).json({ error: 'Song nicht gefunden' });
    return;
  }

  const guess = req.body.guess;
  const correct = guess.toLowerCase() === song.title.toLowerCase();

  res.json({ correct: correct });
}
