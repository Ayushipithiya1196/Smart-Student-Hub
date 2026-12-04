import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Please add a full name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email address',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ['student', 'faculty', 'admin'],
      default: 'student',
    },
    studentId: {
      type: String,
      default: null,
    },
    enrollmentNumber: {
      type: String,
      default: null,
    },
    facultyId: {
      type: String,
      default: null,
    },
    adminId: {
      type: String,
      default: null,
    },
    department: {
      type: String,
      default: 'Computer Science & Engineering',
    },
    course: {
      type: String,
      default: 'B.Tech Computer Science',
    },
    academicYear: {
      type: String,
      default: '4th Year (2025)',
    },
    semester: {
      type: String,
      default: '7th',
    },
    designation: {
      type: String,
      default: null,
    },
    profileImage: {
      type: String,
      default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    },
    phone: {
      type: String,
      default: '',
    },
    bio: {
      type: String,
      default: '',
    },
    cgpa: {
      type: Number,
      default: 8.85,
      min: 0,
      max: 10,
    },
    attendancePercentage: {
      type: Number,
      default: 91,
      min: 0,
      max: 100,
    },
    creditsEarned: {
      type: Number,
      default: 0,
    },
    dateOfBirth: {
      type: String,
      default: '2003-08-15',
    },
    bloodGroup: {
      type: String,
      default: 'O+',
    },
    address: {
      type: String,
      default: 'Gujarat, India',
    },
    socialLinks: {
      github: { type: String, default: '' },
      linkedin: { type: String, default: '' },
      portfolio: { type: String, default: '' },
    },
    projects: [
      {
        title: { type: String, required: true },
        description: { type: String, default: '' },
        githubUrl: { type: String, default: '' },
        liveUrl: { type: String, default: '' },
      },
    ],
    skills: {
      type: [String],
      default: [],
    },
    interests: {
      type: [String],
      default: [],
    },
    preferences: {
      notifications: {
        inApp: { type: Boolean, default: true },
        emailDigest: { type: Boolean, default: true },
        opportunityAlerts: { type: Boolean, default: true },
        approvalAlerts: { type: Boolean, default: true },
      },
      privacy: {
        publicPortfolio: { type: Boolean, default: true },
        showCgpaOnPortfolio: { type: Boolean, default: true },
        showAttendanceOnPortfolio: { type: Boolean, default: false },
        allowRecruiterDiscovery: { type: Boolean, default: true },
      },
      appearance: {
        theme: { type: String, enum: ['light', 'dark', 'system'], default: 'light' },
        compactMode: { type: Boolean, default: false },
        language: { type: String, default: 'en' },
      },
      facultyPreferences: {
        autoApproveVerifiedCerts: { type: Boolean, default: false },
        defaultReviewSort: { type: String, enum: ['newest', 'oldest', 'credits'], default: 'newest' },
        requireRemarksOnReject: { type: Boolean, default: true },
      },
    },
    resetPasswordToken: {
      type: String,
      default: null,
      select: false,
    },
    resetPasswordExpire: {
      type: Date,
      default: null,
      select: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Encrypt password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Match password instance method
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
