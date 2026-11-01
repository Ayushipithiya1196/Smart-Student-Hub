import express from 'express';
import { getStudentDashboard } from '../controllers/studentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/dashboard', protect, authorize('student', 'admin'), getStudentDashboard);

export default router;
