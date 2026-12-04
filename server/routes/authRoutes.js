import express from 'express';
import {
  registerStudent,
  loginUser,
  getMe,
  updateProfile,
  changePassword,
  getUserSettings,
  updateUserSettings,
  forgotPassword,
  resetPassword,
  exportMyData,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerStudent);
router.post('/login', loginUser);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);
router.get('/settings', protect, getUserSettings);
router.put('/settings', protect, updateUserSettings);
router.get('/export-data', protect, exportMyData);

export default router;
