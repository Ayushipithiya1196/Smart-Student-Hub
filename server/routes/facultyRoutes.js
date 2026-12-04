import express from 'express';
import {
  getFacultyDashboard,
  getPendingQueue,
  approveActivity,
  rejectActivity,
  getReviewedActivities,
  getFacultyStudents,
  getFacultyStudentDetails,
} from '../controllers/facultyController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(authorize('faculty', 'admin'));

router.get('/dashboard', getFacultyDashboard);
router.get('/pending', getPendingQueue);
router.get('/reviewed', getReviewedActivities);
router.get('/students', getFacultyStudents);
router.get('/students/:id', getFacultyStudentDetails);
router.put('/activities/:id/approve', approveActivity);
router.put('/activities/:id/reject', rejectActivity);

export default router;
