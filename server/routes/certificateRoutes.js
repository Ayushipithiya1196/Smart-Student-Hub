import express from 'express';
import {
  getCertificates,
  uploadCertificate,
  getCertificateByActivity,
  deleteCertificate,
} from '../controllers/certificateController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getCertificates);
router.post('/upload', upload.single('certificate'), uploadCertificate);
router.get('/activity/:activityId', getCertificateByActivity);
router.delete('/:id', deleteCertificate);

export default router;
