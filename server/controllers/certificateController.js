import Certificate from '../models/Certificate.js';
import Activity from '../models/Activity.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Upload & attach a certificate file to an activity
// @route   POST /api/v1/certificates/upload
// @access  Private (Student)
export const uploadCertificate = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('Please upload a valid certificate file (PDF, PNG, or JPG)');
  }

  const { activityId } = req.body;

  if (!activityId) {
    res.status(400);
    throw new Error('Please specify the activityId to attach this certificate to');
  }

  const activity = await Activity.findById(activityId);
  if (!activity) {
    res.status(404);
    throw new Error('Associated activity record not found');
  }

  if (activity.student.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to upload certificate for another student\'s activity');
  }

  const fileUrl = `/uploads/${req.file.filename}`;

  const cert = await Certificate.create({
    activity: activity._id,
    student: req.user._id,
    originalFileName: req.file.originalname,
    storedFileName: req.file.filename,
    fileUrl,
    mimeType: req.file.mimetype,
    fileSize: req.file.size,
  });

  activity.certificateUrl = fileUrl;
  activity.certificateName = req.file.originalname;
  await activity.save();

  res.status(201).json({
    success: true,
    message: 'Certificate uploaded and attached successfully',
    data: cert,
  });
});

// @desc    Get certificate metadata by activity ID
// @route   GET /api/v1/certificates/activity/:activityId
// @access  Private
export const getCertificateByActivity = asyncHandler(async (req, res) => {
  const cert = await Certificate.findOne({ activity: req.params.activityId });

  if (!cert) {
    res.status(404);
    throw new Error('Certificate record not found for this activity');
  }

  res.json({
    success: true,
    data: cert,
  });
});
