import Certificate from '../models/Certificate.js';
import Activity from '../models/Activity.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Get all certificates for logged in student (or all for faculty/admin)
// @route   GET /api/v1/certificates
// @access  Private
export const getCertificates = asyncHandler(async (req, res) => {
  const query = req.user.role === 'student' ? { student: req.user._id } : {};
  const certificates = await Certificate.find(query)
    .populate('activity', 'title category organization status startDate')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: certificates.length,
    data: certificates,
  });
});

// @desc    Upload & attach a certificate file to an activity
// @route   POST /api/v1/certificates/upload
// @access  Private (Student)
export const uploadCertificate = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('Please upload a valid certificate file (PDF, PNG, or JPG)');
  }

  const { activityId, title, issuer, issueDate } = req.body;
  const fileUrl = `/uploads/${req.file.filename}`;

  let activity = null;
  if (activityId) {
    activity = await Activity.findById(activityId);
    if (!activity) {
      res.status(404);
      throw new Error('Associated activity record not found');
    }
    if (activity.student.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to upload certificate for another student\'s activity');
    }
  } else {
    // Auto-create an activity record for standalone certificate upload so it enters faculty verification
    activity = await Activity.create({
      student: req.user._id,
      studentName: req.user.fullName,
      studentId: req.user.studentId || 'CS2022045',
      department: req.user.department || 'Computer Science & Engineering',
      title: title || req.file.originalname.replace(/\.[^/.]+$/, ''),
      description: `Certificate issued by ${issuer || 'Accredited Body'}`,
      category: 'Certification',
      organization: issuer || 'Accredited Body',
      startDate: issueDate || new Date().toISOString().split('T')[0],
      endDate: issueDate || new Date().toISOString().split('T')[0],
      certificateUrl: fileUrl,
      certificateName: req.file.originalname,
      status: 'Pending',
    });
  }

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

// @desc    Delete certificate
// @route   DELETE /api/v1/certificates/:id
// @access  Private
export const deleteCertificate = asyncHandler(async (req, res) => {
  const cert = await Certificate.findById(req.params.id);
  if (!cert) {
    res.status(404);
    throw new Error('Certificate not found');
  }
  if (cert.student.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to delete this certificate');
  }
  await cert.deleteOne();
  res.json({
    success: true,
    message: 'Certificate deleted successfully',
  });
});
