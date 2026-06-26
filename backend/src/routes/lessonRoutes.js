import express from 'express';
import { completeLesson, getLessonBySlug, getLessons } from '../controllers/lessonController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getLessons);
router.get('/:slug', protect, getLessonBySlug);
router.post('/:lessonId/complete', protect, completeLesson);

export default router;
