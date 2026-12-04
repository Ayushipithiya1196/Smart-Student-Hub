import Activity from '../models/Activity.js';
import Notification from '../models/Notification.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Create a new student activity submission
// @route   POST /api/v1/activities
// @access  Private (Student)
export const createActivity = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    category,
    organization,
    achievementLevel,
    startDate,
    endDate,
    skills,
    participationType,
    credits,
    semester,
    academicYear,
    certificateName,
    certificateUrl,
  } = req.body;

  if (!title || !description || !category || !organization) {
    res.status(400);
    throw new Error('Please fill in all required fields: title, description, category, organization');
  }

  const activity = await Activity.create({
    student: req.user._id,
    studentName: req.user.fullName,
    studentId: req.user.studentId || 'CS2022045',
    department: req.user.department || 'Computer Science & Engineering',
    title,
    description,
    category,
    organization,
    achievementLevel: achievementLevel || 'Institutional',
    startDate,
    endDate,
    skills: Array.isArray(skills) ? skills : (skills ? skills.split(',').map(s => s.trim()).filter(Boolean) : []),
    participationType: participationType || 'Individual',
    credits: Number(credits) || 2,
    semester: semester || req.user.semester || '7th',
    academicYear: academicYear || req.user.academicYear || '2026 - 2027',
    certificateName: certificateName || '',
    certificateUrl: certificateUrl || '',
    status: 'Pending',
  });

  // Create notification for student
  await Notification.create({
    recipient: req.user._id,
    title: 'Submission Received',
    message: `Your submission "${title}" has been received and is pending faculty verification.`,
    type: 'info',
    relatedActivity: activity._id,
    link: '/student/activities',
  });

  res.status(201).json({
    success: true,
    message: 'Activity submitted successfully',
    data: activity,
  });
});

// @desc    Get logged in student's activities
// @route   GET /api/v1/activities/my
// @access  Private (Student)
export const getMyActivities = asyncHandler(async (req, res) => {
  const { status, category, search } = req.query;

  let query = { student: req.user._id };

  if (status && status !== 'all') {
    query.status = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
  }

  if (category && category !== 'all') {
    query.category = new RegExp(category, 'i');
  }

  if (search) {
    query.title = { $regex: search, $options: 'i' };
  }

  const activities = await Activity.find(query).sort({ createdAt: -1 });

  res.json({
    success: true,
    count: activities.length,
    data: activities,
  });
});

// @desc    Get single activity details by ID
// @route   GET /api/v1/activities/:id
// @access  Private
export const getActivityById = asyncHandler(async (req, res) => {
  const activity = await Activity.findById(req.params.id);

  if (!activity) {
    res.status(404);
    throw new Error('Activity record not found');
  }

  // Enforce access control: Student can only view their own activity unless they are faculty or admin
  if (req.user.role === 'student' && activity.student.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to access another student\'s private record');
  }

  res.json({
    success: true,
    data: activity,
  });
});

// @desc    Update a pending activity
// @route   PUT /api/v1/activities/:id
// @access  Private (Student)
export const updateActivity = asyncHandler(async (req, res) => {
  const activity = await Activity.findById(req.params.id);

  if (!activity) {
    res.status(404);
    throw new Error('Activity not found');
  }

  if (activity.student.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to edit this record');
  }

  if (activity.status !== 'Pending') {
    res.status(400);
    throw new Error('Verified or reviewed activities cannot be modified. Resubmit if rejected.');
  }

  activity.title = req.body.title || activity.title;
  activity.description = req.body.description || activity.description;
  activity.category = req.body.category || activity.category;
  activity.organization = req.body.organization || activity.organization;
  activity.achievementLevel = req.body.achievementLevel || activity.achievementLevel;
  activity.startDate = req.body.startDate || activity.startDate;
  activity.endDate = req.body.endDate || activity.endDate;
  if (req.body.skills) {
    activity.skills = Array.isArray(req.body.skills) ? req.body.skills : req.body.skills.split(',').map(s => s.trim());
  }

  const updated = await activity.save();

  res.json({
    success: true,
    message: 'Activity updated successfully',
    data: updated,
  });
});

// @desc    Delete a pending activity
// @route   DELETE /api/v1/activities/:id
// @access  Private (Student)
export const deleteActivity = asyncHandler(async (req, res) => {
  const activity = await Activity.findById(req.params.id);

  if (!activity) {
    res.status(404);
    throw new Error('Activity not found');
  }

  if (activity.student.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to delete this activity');
  }

  if (activity.status === 'Approved' && req.user.role !== 'admin') {
    res.status(400);
    throw new Error('Approved records cannot be deleted by students');
  }

  await activity.deleteOne();

  res.json({
    success: true,
    message: 'Activity record deleted successfully',
  });
});

// @desc    Resubmit a rejected activity
// @route   PUT /api/v1/activities/:id/resubmit
// @access  Private (Student)
export const resubmitActivity = asyncHandler(async (req, res) => {
  const activity = await Activity.findById(req.params.id);

  if (!activity) {
    res.status(404);
    throw new Error('Activity record not found');
  }

  if (activity.student.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to resubmit this record');
  }

  if (activity.status !== 'Rejected') {
    res.status(400);
    throw new Error('Only rejected activities can be resubmitted');
  }

  activity.title = req.body.title || activity.title;
  activity.description = req.body.description || activity.description;
  activity.category = req.body.category || activity.category;
  activity.organization = req.body.organization || activity.organization;
  activity.status = 'Pending';
  activity.rejectionReason = '';
  activity.submittedAt = Date.now();

  const resubmitted = await activity.save();

  // Create notification for student
  await Notification.create({
    recipient: req.user._id,
    title: 'Resubmission Received',
    message: `Your resubmission for "${activity.title}" has been sent back for faculty verification.`,
    type: 'info',
    relatedActivity: activity._id,
    link: '/student/activities',
  });

  res.json({
    success: true,
    message: 'Activity resubmitted successfully for verification',
    data: resubmitted,
  });
});

// @desc    Get all activities (Faculty / Admin access)
// @route   GET /api/v1/activities
// @access  Private (Faculty / Admin)
export const getAllActivities = asyncHandler(async (req, res) => {
  const { status, department, category, search } = req.query;

  let query = {};

  if (status && status !== 'all') {
    query.status = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
  }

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

  const activities = await Activity.find(query).sort({ createdAt: -1 });

  res.json({
    success: true,
    count: activities.length,
    data: activities,
  });
});
