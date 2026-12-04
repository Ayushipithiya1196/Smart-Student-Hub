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
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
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
