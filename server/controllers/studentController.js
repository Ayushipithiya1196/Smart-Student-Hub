import Activity from '../models/Activity.js';
import Certificate from '../models/Certificate.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Get logged in student dashboard real metrics
// @route   GET /api/v1/students/dashboard
// @access  Private (Student)
export const getStudentDashboard = asyncHandler(async (req, res) => {
  const studentId = req.user._id;

  const totalCount = await Activity.countDocuments({ student: studentId });
  const verifiedCount = await Activity.countDocuments({ student: studentId, status: 'Approved' });
  const pendingCount = await Activity.countDocuments({ student: studentId, status: 'Pending' });
  const rejectedCount = await Activity.countDocuments({ student: studentId, status: 'Rejected' });
  const certCount = await Certificate.countDocuments({ student: studentId });

  // Group achievements by category
  const categoryStats = await Activity.aggregate([
    { $match: { student: studentId } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
  ]);

  const recentActivities = await Activity.find({ student: studentId })
    .sort({ createdAt: -1 })
    .limit(3);

  res.json({
    success: true,
    data: {
      totalCount,
      verifiedCount,
      pendingCount,
      rejectedCount,
      certCount,
      categoryStats,
      recentActivities,
    },
  });
});
