import express from 'express';
import { getQuizByLesson, submitQuiz } from '../controllers/quizController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/lesson/:lessonId', protect, getQuizByLesson);
router.post('/:quizId/submit', protect, submitQuiz);

export default router;
