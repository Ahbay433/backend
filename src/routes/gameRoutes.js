import express from 'express';
import { getGameWords } from '../controllers/games/gameController.js';

const router = express.Router();

router.get('/words', getGameWords);

export default router;
