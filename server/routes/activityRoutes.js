import express from 'express';
import {
  createActivity,
  getMyActivities,
  getActivityById,
  updateActivity,
  deleteActivity,
  resubmitActivity,
  getAllActivities,
} from '../controllers/activityController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/', authorize('student'), createActivity);
router.get('/my', authorize('student'), getMyActivities);
router.get('/', authorize('faculty', 'admin'), getAllActivities);
router.get('/:id', getActivityById);
router.put('/:id', authorize('student'), updateActivity);
router.delete('/:id', authorize('student', 'admin'), deleteActivity);
router.put('/:id/resubmit', authorize('student'), resubmitActivity);

export default router;
