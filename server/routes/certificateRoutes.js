import express from 'express';
import { uploadCertificate, getCertificateByActivity } from '../controllers/certificateController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.use(protect);

router.post('/upload', upload.single('certificate'), uploadCertificate);
router.get('/activity/:activityId', getCertificateByActivity);

export default router;
