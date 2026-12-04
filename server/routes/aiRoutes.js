import express from 'express';
import {
  runAiAssist,
  vectorSearchEndpoint,
  getVectorStatus,
  reindexVectors,
} from '../controllers/aiController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Demo-safe conversational chat endpoint + authenticated RAG endpoint
router.post('/chat', runAiAssist);
router.post('/assist', protect, runAiAssist);
router.get('/vector-search', protect, vectorSearchEndpoint);
router.get('/vector-status', protect, getVectorStatus);
router.post('/reindex', protect, authorize('admin'), reindexVectors);

export default router;
