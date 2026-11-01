import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Register a new student account
// @route   POST /api/v1/auth/register
// @access  Public
export const registerStudent = asyncHandler(async (req, res) => {
  const { fullName, email, password, studentId, department, course, academicYear } = req.body;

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
    studentId: studentId || `CS${Math.floor(100000 + Math.random() * 900000)}`,
    department: department || 'Computer Science & Engineering',
    course: course || 'B.Tech Computer Science',
    academicYear: academicYear || '4th Year (2025)',
  });

  if (user) {
    res.status(201).json({
      success: true,
      message: 'Student account registered successfully',
      data: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        studentId: user.studentId,
        department: user.department,
        course: user.course,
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
        facultyId: user.facultyId,
        adminId: user.adminId,
        department: user.department,
        course: user.course,
        academicYear: user.academicYear,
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
    user.skills = req.body.skills || user.skills;
    user.interests = req.body.interests || user.interests;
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
