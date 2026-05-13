import express from 'express';
import { getTranslations } from '../controllers/ui/uiController.js';

const router = express.Router();

router.get('/translations', getTranslations);

export default router;
