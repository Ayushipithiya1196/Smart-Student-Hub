import express from 'express';
import {
  getAdminDashboard,
  getUsers,
  createUser,
  updateUserStatus,
  updateUserRole,
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  getSystemSettings,
  updateSystemSettings,
  syncIntegration,
} from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.get('/dashboard', getAdminDashboard);
router.get('/users', getUsers);
router.post('/users', createUser);
router.put('/users/:id/status', updateUserStatus);
router.put('/users/:id/role', updateUserRole);

router.get('/departments', getDepartments);
router.post('/departments', createDepartment);
router.put('/departments/:id', updateDepartment);
router.delete('/departments/:id', deleteDepartment);

router.get('/settings', getSystemSettings);
router.put('/settings', updateSystemSettings);
router.post('/integrations/:id/sync', syncIntegration);

export default router;
