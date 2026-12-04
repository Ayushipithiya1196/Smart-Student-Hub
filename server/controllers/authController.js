import crypto from 'crypto';
import User from '../models/User.js';
import Activity from '../models/Activity.js';
import Certificate from '../models/Certificate.js';
import generateToken from '../utils/generateToken.js';
import asyncHandler from '../utils/asyncHandler.js';

const DEFAULT_PREFERENCES = {
  notifications: {
    inApp: true,
    emailDigest: true,
    opportunityAlerts: true,
    approvalAlerts: true,
  },
  privacy: {
    publicPortfolio: true,
    showCgpaOnPortfolio: true,
    showAttendanceOnPortfolio: false,
    allowRecruiterDiscovery: true,
  },
  appearance: {
    theme: 'light',
    compactMode: false,
    language: 'en',
  },
  facultyPreferences: {
    autoApproveVerifiedCerts: false,
    defaultReviewSort: 'newest',
    requireRemarksOnReject: true,
  },
};

const mergePreferences = (existing = {}, incoming = {}) => ({
  notifications: {
    ...DEFAULT_PREFERENCES.notifications,
    ...(existing?.notifications || {}),
    ...(incoming?.notifications || {}),
  },
  privacy: {
    ...DEFAULT_PREFERENCES.privacy,
    ...(existing?.privacy || {}),
    ...(incoming?.privacy || {}),
  },
  appearance: {
    ...DEFAULT_PREFERENCES.appearance,
    ...(existing?.appearance || {}),
    ...(incoming?.appearance || {}),
  },
  facultyPreferences: {
    ...DEFAULT_PREFERENCES.facultyPreferences,
    ...(existing?.facultyPreferences || {}),
    ...(incoming?.facultyPreferences || {}),
  },
});

// @desc    Register a new student account
// @route   POST /api/v1/auth/register
// @access  Public
export const registerStudent = asyncHandler(async (req, res) => {
  const { fullName, email, password, studentId, enrollmentNumber, department, course, academicYear, semester } = req.body;

  if (!fullName || !email || !password) {
    res.status(400);
    throw new Error('Please fill in all required fields: fullName, email, password');
  }

  const userExists = await User.findOne({ email: email.toLowerCase() });
  if (userExists) {
    res.status(400);
    throw new Error('An account with this email address already exists');
  }

  // Enforce public registration role to be student ONLY
  const user = await User.create({
    fullName,
    email: email.toLowerCase(),
    password,
    role: 'student',
    studentId: studentId || enrollmentNumber || `CS${Math.floor(100000 + Math.random() * 900000)}`,
    enrollmentNumber: enrollmentNumber || studentId || null,
    department: department || 'Computer Science & Engineering',
    course: course || 'B.Tech Computer Science',
    academicYear: academicYear || '2026 - 2027',
    semester: semester || 'Semester 1',
    preferences: DEFAULT_PREFERENCES,
  });

  if (user) {
    res.status(201).json({
      success: true,
      message: 'Student account registered successfully',
      data: {
        _id: user._id,
        fullName: user.fullName,
        name: user.fullName,
        email: user.email,
        role: user.role,
        studentId: user.studentId,
        enrollmentNumber: user.enrollmentNumber,
        department: user.department,
        course: user.course,
        academicYear: user.academicYear,
        semester: user.semester,
        cgpa: user.cgpa,
        attendancePercentage: user.attendancePercentage,
        creditsEarned: user.creditsEarned,
        avatar: user.profileImage,
        skills: user.skills,
        socialLinks: user.socialLinks,
        projects: user.projects,
        preferences: mergePreferences(user.preferences),
        token: generateToken(user._id),
      },
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data provided');
  }
});

// @desc    Authenticate user & return JWT token
// @route   POST /api/v1/auth/login
// @access  Public
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Please provide email and password');
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

  if (user && (await user.matchPassword(password))) {
    if (!user.isActive) {
      res.status(403);
      throw new Error('Your user account has been deactivated. Contact support.');
    }

    res.json({
      success: true,
      message: 'Logged in successfully',
      data: {
        _id: user._id,
        fullName: user.fullName,
        name: user.fullName,
        email: user.email,
        role: user.role,
        studentId: user.studentId,
        enrollmentNumber: user.enrollmentNumber,
        facultyId: user.facultyId,
        adminId: user.adminId,
        department: user.department,
        course: user.course,
        academicYear: user.academicYear,
        semester: user.semester,
        cgpa: user.cgpa,
        attendancePercentage: user.attendancePercentage,
        creditsEarned: user.creditsEarned,
        phone: user.phone,
        bio: user.bio,
        address: user.address,
        dateOfBirth: user.dateOfBirth,
        bloodGroup: user.bloodGroup,
        skills: user.skills,
        interests: user.interests,
        socialLinks: user.socialLinks,
        projects: user.projects,
        preferences: mergePreferences(user.preferences),
        avatar: user.profileImage,
        token: generateToken(user._id),
      },
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password credential');
  }
});

// @desc    Get currently logged in user profile
// @route   GET /api/v1/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    res.json({
      success: true,
      data: user,
    });
  } else {
    res.status(404);
    throw new Error('User account not found');
  }
});

// @desc    Update user profile details
// @route   PUT /api/v1/auth/profile
// @access  Private
export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.fullName = req.body.fullName || user.fullName;
    user.phone = req.body.phone !== undefined ? req.body.phone : user.phone;
    user.bio = req.body.bio !== undefined ? req.body.bio : user.bio;
    user.address = req.body.address !== undefined ? req.body.address : user.address;
    user.dateOfBirth = req.body.dateOfBirth !== undefined ? req.body.dateOfBirth : user.dateOfBirth;
    user.bloodGroup = req.body.bloodGroup !== undefined ? req.body.bloodGroup : user.bloodGroup;
    user.department = req.body.department || user.department;
    user.course = req.body.course || user.course;
    user.semester = req.body.semester || user.semester;
    user.academicYear = req.body.academicYear || user.academicYear;
    if (req.body.cgpa !== undefined) user.cgpa = Number(req.body.cgpa);
    if (req.body.attendancePercentage !== undefined) {
      user.attendancePercentage = Number(req.body.attendancePercentage);
    }
    if (req.body.skills) user.skills = req.body.skills;
    if (req.body.interests) user.interests = req.body.interests;
    if (req.body.socialLinks) {
      user.socialLinks = { ...user.socialLinks, ...req.body.socialLinks };
    }
    if (Array.isArray(req.body.projects)) {
      user.projects = req.body.projects;
    }
    if (req.body.profileImage) {
      user.profileImage = req.body.profileImage;
    }

    const updatedUser = await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedUser,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Change password securely
// @route   PUT /api/v1/auth/change-password
// @access  Private
export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    res.status(400);
    throw new Error('Please provide both current password and new password');
  }

  if (String(newPassword).length < 6) {
    res.status(400);
    throw new Error('New password must be at least 6 characters long');
  }

  if (currentPassword === newPassword) {
    res.status(400);
    throw new Error('New password must be different from your current password');
  }

  const user = await User.findById(req.user._id).select('+password');

  if (!user || !(await user.matchPassword(currentPassword))) {
    res.status(400);
    throw new Error('Current password does not match');
  }

  user.password = newPassword;
  await user.save();

  res.json({
    success: true,
    message: 'Password changed successfully',
  });
});

// @desc    Get user preferences & settings
// @route   GET /api/v1/auth/settings
// @access  Private
export const getUserSettings = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  res.json({
    success: true,
    data: mergePreferences(user.preferences),
  });
});

// @desc    Update user preferences & settings
// @route   PUT /api/v1/auth/settings
// @access  Private
export const updateUserSettings = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  const current = user.preferences ? user.preferences.toObject?.() || user.preferences : {};
  const nextPreferences = mergePreferences(current, req.body);

  user.preferences = nextPreferences;
  user.markModified('preferences');
  await user.save();

  res.json({
    success: true,
    message: 'Settings saved successfully',
    data: nextPreferences,
  });
});

// @desc    Request password reset token
// @route   POST /api/v1/auth/forgot-password
// @access  Public
export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email) {
    res.status(400);
    throw new Error('Please provide a valid email address');
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    return res.json({
      success: true,
      message: 'If an account with that email exists, password recovery instructions have been generated.',
    });
  }

  const rawToken = crypto.randomBytes(24).toString('hex');
  const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpire = new Date(Date.now() + 30 * 60 * 1000);
  await user.save({ validateBeforeSave: false });

  res.json({
    success: true,
    message: 'Password reset token generated successfully.',
    ...(process.env.NODE_ENV !== 'production' ? { resetToken: rawToken } : {}),
  });
});

// @desc    Reset password with token
// @route   POST /api/v1/auth/reset-password
// @access  Public
export const resetPassword = asyncHandler(async (req, res) => {
  const { token, email, newPassword } = req.body;
  if (!newPassword || String(newPassword).length < 6) {
    res.status(400);
    throw new Error('New password must be at least 6 characters long');
  }

  let user = null;
  if (token) {
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: new Date() },
    }).select('+resetPasswordToken +resetPasswordExpire');
  } else if (email && process.env.NODE_ENV !== 'production') {
    user = await User.findOne({ email: email.toLowerCase() });
  }

  if (!user) {
    res.status(400);
    throw new Error('Invalid or expired password reset token');
  }

  user.password = newPassword;
  user.resetPasswordToken = null;
  user.resetPasswordExpire = null;
  await user.save();

  res.json({
    success: true,
    message: 'Password has been reset successfully. You can now log in.',
  });
});

// @desc    Export logged-in user personal data & records
// @route   GET /api/v1/auth/export-data
// @access  Private
export const exportMyData = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  const activities = await Activity.find({ student: user._id }).sort({ createdAt: -1 });
  const certificates = await Certificate.find({ student: user._id }).sort({ createdAt: -1 });

  res.json({
    success: true,
    data: {
      exportedAt: new Date().toISOString(),
      account: user,
      activities,
      certificates,
    },
  });
});
