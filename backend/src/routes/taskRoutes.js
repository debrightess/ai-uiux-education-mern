import express from 'express';
import { createTask, getTasks, reviewSubmission, submitTask } from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';
import { allowRoles } from '../middleware/roles.js';

const router = express.Router();

router.get('/', protect, getTasks);
router.post('/', protect, allowRoles('admin'), createTask);
router.post('/:taskId/submit', protect, allowRoles('learner', 'admin'), submitTask);
router.patch('/:taskId/submissions/:submissionId/review', protect, allowRoles('admin'), reviewSubmission);

export default router;
