import express from 'express';
import { askAssistant, getRecommendations } from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/assistant', protect, askAssistant);
router.get('/recommendations', protect, getRecommendations);

export default router;
