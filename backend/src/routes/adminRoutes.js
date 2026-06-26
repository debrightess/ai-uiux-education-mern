import express from 'express';
import {
  createLesson,
  createQuiz,
  deleteLesson,
  getAdminStats,
  getSubmissions,
  getUsers,
  updateLesson,
} from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';
import { allowRoles } from '../middleware/roles.js';

const router = express.Router();

router.use(protect, allowRoles('admin'));

router.get('/stats', getAdminStats);
router.get('/users', getUsers);
router.get('/submissions', getSubmissions);
router.post('/lessons', createLesson);
router.patch('/lessons/:id', updateLesson);
router.delete('/lessons/:id', deleteLesson);
router.post('/quizzes', createQuiz);

export default router;
