import express from 'express';
import { getAllSongs, getRandomSong, getSongById, guessSong } from '../controllers/songsController.js';

const router = express.Router();

router.get('/', getAllSongs);
router.get('/random', getRandomSong);
router.get('/:id', getSongById);
router.post('/:id/guess', guessSong);

export default router;
