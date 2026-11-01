import Activity from '../models/Activity.js';
import Notification from '../models/Notification.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Get faculty dashboard real database metrics
// @route   GET /api/v1/faculty/dashboard
// @access  Private (Faculty / Admin)
export const getFacultyDashboard = asyncHandler(async (req, res) => {
  const pendingCount = await Activity.countDocuments({ status: 'Pending' });
  const approvedCount = await Activity.countDocuments({ status: 'Approved' });
  const rejectedCount = await Activity.countDocuments({ status: 'Rejected' });
  const totalReviewed = approvedCount + rejectedCount;

  const recentPending = await Activity.find({ status: 'Pending' })
    .sort({ createdAt: -1 })
    .limit(5);

  res.json({
    success: true,
    data: {
      pendingReviews: pendingCount,
      totalReviewed,
      approvedCount,
      rejectedCount,
      recentPending,
    },
  });
});

// @desc    Get pending verification queue
// @route   GET /api/v1/faculty/pending
// @access  Private (Faculty / Admin)
export const getPendingQueue = asyncHandler(async (req, res) => {
  const { department, category, search } = req.query;

  let query = { status: 'Pending' };

  if (department && department !== 'all') {
    query.department = new RegExp(department, 'i');
  }

  if (category && category !== 'all') {
    query.category = new RegExp(category, 'i');
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { studentName: { $regex: search, $options: 'i' } },
      { organization: { $regex: search, $options: 'i' } },
    ];
  }

  const pendingActivities = await Activity.find(query).sort({ createdAt: -1 });

  res.json({
    success: true,
    count: pendingActivities.length,
    data: pendingActivities,
  });
});

// @desc    Approve a student activity submission
// @route   PUT /api/v1/activities/:id/approve
// @access  Private (Faculty / Admin)
export const approveActivity = asyncHandler(async (req, res) => {
  const activity = await Activity.findById(req.params.id);

  if (!activity) {
    res.status(404);
    throw new Error('Activity record not found');
  }

  if (activity.status === 'Approved') {
    res.status(400);
    throw new Error('Activity has already been approved');
  }

  // Prevent student from approving their own activity if student role is somehow used
  if (activity.student.toString() === req.user._id.toString()) {
    res.status(403);
    throw new Error('Conflict of interest: You cannot verify or approve your own activity submission');
  }

  activity.status = 'Approved';
  activity.reviewedBy = req.user._id;
  activity.reviewerName = req.user.fullName;
  activity.reviewedAt = new Date();
  activity.remarks = req.body.remarks || 'Verified against official institutional credentials.';
  activity.rejectionReason = '';

  await activity.save();

  // Create success notification for student
  await Notification.create({
    recipient: activity.student,
    title: 'Achievement Approved 🎉',
    message: `Your submission "${activity.title}" has been verified & approved by ${req.user.fullName}.`,
    type: 'success',
    relatedActivity: activity._id,
    link: '/student/activities',
  });

  res.json({
    success: true,
    message: 'Activity approved successfully',
    data: activity,
  });
});

// @desc    Reject a student activity submission with mandatory reason
// @route   PUT /api/v1/activities/:id/reject
// @access  Private (Faculty / Admin)
export const rejectActivity = asyncHandler(async (req, res) => {
  const { rejectionReason, remarks } = req.body;

  if (!rejectionReason || !rejectionReason.trim()) {
    res.status(400);
    throw new Error('A mandatory rejection reason must be provided when rejecting a submission');
  }

  const activity = await Activity.findById(req.params.id);

  if (!activity) {
    res.status(404);
    throw new Error('Activity record not found');
  }

  if (activity.student.toString() === req.user._id.toString()) {
    res.status(403);
    throw new Error('Conflict of interest: You cannot reject your own submission');
  }

  activity.status = 'Rejected';
  activity.reviewedBy = req.user._id;
  activity.reviewerName = req.user.fullName;
  activity.reviewedAt = new Date();
  activity.rejectionReason = rejectionReason;
  activity.remarks = remarks || rejectionReason;

  await activity.save();

  // Create warning notification for student
  await Notification.create({
    recipient: activity.student,
    title: 'Achievement Rejected ⚠️',
    message: `Your submission "${activity.title}" was rejected by ${req.user.fullName}. Reason: ${rejectionReason}`,
    type: 'warning',
    relatedActivity: activity._id,
    link: '/student/activities',
  });

  res.json({
    success: true,
    message: 'Activity rejected with remarks',
    data: activity,
  });
});

// @desc    Get reviewed activities by faculty
// @route   GET /api/v1/faculty/reviewed
// @access  Private (Faculty / Admin)
export const getReviewedActivities = asyncHandler(async (req, res) => {
  const reviewed = await Activity.find({
    status: { $in: ['Approved', 'Rejected'] },
  }).sort({ reviewedAt: -1 });

  res.json({
    success: true,
    count: reviewed.length,
    data: reviewed,
  });
});
