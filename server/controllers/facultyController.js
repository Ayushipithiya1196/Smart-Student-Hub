import Activity from '../models/Activity.js';
import Certificate from '../models/Certificate.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Get faculty dashboard real database metrics
// @route   GET /api/v1/faculty/dashboard
// @access  Private (Faculty / Admin)
export const getFacultyDashboard = asyncHandler(async (req, res) => {
  const pendingCount = await Activity.countDocuments({ status: 'Pending' });
  const approvedCount = await Activity.countDocuments({ status: 'Approved' });
  const rejectedCount = await Activity.countDocuments({ status: 'Rejected' });
  const totalStudents = await User.countDocuments({ role: 'student' });
  const totalActivities = await Activity.countDocuments();
  const totalReviewed = approvedCount + rejectedCount;

  const recentPending = await Activity.find({ status: 'Pending' })
    .sort({ createdAt: -1 })
    .limit(5);

  res.json({
    success: true,
    data: {
      totalStudents,
      pendingReviews: pendingCount,
      pendingCount,
      totalReviewed,
      approvedCount,
      rejectedCount,
      totalActivities,
      recentPending,
    },
  });
});

// @desc    Get all students for faculty mentoring
// @route   GET /api/v1/faculty/students
// @access  Private (Faculty / Admin)
export const getFacultyStudents = asyncHandler(async (req, res) => {
  const { department, search } = req.query;
  const query = { role: 'student' };

  if (department && department !== 'all') {
    query.department = new RegExp(department, 'i');
  }
  if (search) {
    query.$or = [
      { fullName: { $regex: search, $options: 'i' } },
      { studentId: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  const students = await User.find(query).select('-password').sort({ createdAt: -1 });
  res.json({
    success: true,
    count: students.length,
    data: students,
  });
});

// @desc    Get single student details with activities & certificates
// @route   GET /api/v1/faculty/students/:id
// @access  Private (Faculty / Admin)
export const getFacultyStudentDetails = asyncHandler(async (req, res) => {
  const param = req.params.id;
  let student = null;
  if (param.match(/^[0-9a-fA-F]{24}$/)) {
    student = await User.findById(param).select('-password');
  }
  if (!student) {
    student = await User.findOne({ studentId: param }).select('-password');
  }

  if (!student) {
    res.status(404);
    throw new Error('Student not found');
  }

  const activities = await Activity.find({ student: student._id }).sort({ createdAt: -1 });
  const certificates = await Certificate.find({ student: student._id }).sort({ createdAt: -1 });
  const approved = activities.filter(a => a.status === 'Approved');
  const creditsEarned = approved.reduce((sum, a) => sum + (Number(a.credits) || 2), 0);

  res.json({
    success: true,
    data: {
      student,
      activities,
      certificates,
      stats: {
        totalActivities: activities.length,
        approvedActivities: approved.length,
        pendingActivities: activities.filter(a => a.status === 'Pending').length,
        creditsEarned,
        portfolioScore: Math.min(100, 60 + approved.length * 8 + certificates.length * 4),
      },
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

  // Recalculate student's total earned credits
  const approvedForStudent = await Activity.find({ student: activity.student, status: 'Approved' });
  const totalCredits = approvedForStudent.reduce((sum, a) => sum + (Number(a.credits) || 2), 0);
  await User.findByIdAndUpdate(activity.student, { creditsEarned: totalCredits });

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
