import express from 'express';
import {
  getMyPortfolio,
  getPortfolioByStudentId,
} from '../controllers/portfolioController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/me', protect, getMyPortfolio);
router.get('/student/:id', getPortfolioByStudentId);

export default router;
