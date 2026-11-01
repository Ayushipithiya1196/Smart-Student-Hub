import User from '../models/User.js';
import Activity from '../models/Activity.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Get admin dashboard real database stats
// @route   GET /api/v1/admin/dashboard
// @access  Private (Admin)
export const getAdminDashboard = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();
  const studentCount = await User.countDocuments({ role: 'student' });
  const facultyCount = await User.countDocuments({ role: 'faculty' });
  const adminCount = await User.countDocuments({ role: 'admin' });

  const totalActivities = await Activity.countDocuments();
  const approvedCount = await Activity.countDocuments({ status: 'Approved' });
  const pendingCount = await Activity.countDocuments({ status: 'Pending' });
  const rejectedCount = await Activity.countDocuments({ status: 'Rejected' });

  // Group activities by category
  const categoryStats = await Activity.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
  ]);

  // Group activities by department
  const departmentStats = await Activity.aggregate([
    { $group: { _id: '$department', count: { $sum: 1 } } },
  ]);

  res.json({
    success: true,
    data: {
      users: {
        total: totalUsers,
        students: studentCount,
        faculty: facultyCount,
        admins: adminCount,
      },
      activities: {
        total: totalActivities,
        approved: approvedCount,
        pending: pendingCount,
        rejected: rejectedCount,
      },
      categoryStats,
      departmentStats,
    },
  });
});

// @desc    Get all users with search, filtering, and pagination
// @route   GET /api/v1/admin/users
// @access  Private (Admin)
export const getUsers = asyncHandler(async (req, res) => {
  const { role, department, search, status } = req.query;

  let query = {};

  if (role && role !== 'all') {
    query.role = role.toLowerCase();
  }

  if (department && department !== 'all') {
    query.department = new RegExp(department, 'i');
  }

  if (status && status !== 'all') {
    query.isActive = status === 'active';
  }

  if (search) {
    query.$or = [
      { fullName: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { studentId: { $regex: search, $options: 'i' } },
    ];
  }

  const users = await User.find(query).sort({ createdAt: -1 });

  res.json({
    success: true,
    count: users.length,
    data: users,
  });
});

// @desc    Activate or deactivate user account
// @route   PUT /api/v1/admin/users/:id/status
// @access  Private (Admin)
export const updateUserStatus = asyncHandler(async (req, res) => {
  const { isActive } = req.body;
  const targetUser = await User.findById(req.params.id);

  if (!targetUser) {
    res.status(404);
    throw new Error('Target user account not found');
  }

  // Protect against deactivating the last active administrator
  if (targetUser.role === 'admin' && !isActive) {
    const activeAdminCount = await User.countDocuments({ role: 'admin', isActive: true });
    if (activeAdminCount <= 1) {
      res.status(400);
      throw new Error('Security policy protection: Cannot deactivate the last remaining active administrator');
    }
  }

  targetUser.isActive = isActive;
  await targetUser.save();

  res.json({
    success: true,
    message: `User account ${isActive ? 'activated' : 'deactivated'} successfully`,
    data: targetUser,
  });
});

// @desc    Update user role (Admin restricted operation)
// @route   PUT /api/v1/admin/users/:id/role
// @access  Private (Admin)
export const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;

  if (!['student', 'faculty', 'admin'].includes(role)) {
    res.status(400);
    throw new Error('Invalid user role specified. Must be student, faculty, or admin');
  }

  const targetUser = await User.findById(req.params.id);
  if (!targetUser) {
    res.status(404);
    throw new Error('Target user account not found');
  }

  // Prevent demoting the last active administrator
  if (targetUser.role === 'admin' && role !== 'admin') {
    const activeAdminCount = await User.countDocuments({ role: 'admin', isActive: true });
    if (activeAdminCount <= 1) {
      res.status(400);
      throw new Error('Security policy protection: Cannot demote the last remaining administrator account');
    }
  }

  targetUser.role = role;
  await targetUser.save();

  res.json({
    success: true,
    message: `User role updated to '${role}' successfully`,
    data: targetUser,
  });
});
