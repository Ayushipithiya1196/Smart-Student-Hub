import express from 'express';
import {
  generateReport,
  exportReportCSV,
} from '../controllers/reportController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(authorize('admin', 'faculty'));

router.get('/', generateReport);
router.get('/csv', exportReportCSV);

export default router;
