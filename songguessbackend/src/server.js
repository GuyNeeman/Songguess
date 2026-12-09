import express from 'express';
import cors from 'cors';
import songsRouter from './routes/songs.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


app.use('/api/songs', songsRouter);

app.listen(PORT, () => {
  console.log('Server läuft auf http://localhost:' + PORT);
});
