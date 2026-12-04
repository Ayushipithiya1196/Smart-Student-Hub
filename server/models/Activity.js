import mongoose from 'mongoose';
import { generateEmbedding } from '../utils/vectorUtils.js';

const activitySchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    studentName: {
      type: String,
      required: true,
    },
    studentId: {
      type: String,
    },
    department: {
      type: String,
      default: 'Computer Science & Engineering',
    },
    title: {
      type: String,
      required: [true, 'Please add an activity title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: [
        'Workshop',
        'Conference',
        'Internship',
        'Online Course',
        'Certification',
        'Hackathon',
        'Competition',
        'Sports',
        'Cultural Activity',
        'Leadership',
        'Volunteering',
        'Research',
        'Community Service',
        'Seminar',
        'Other',
      ],
    },
    organization: {
      type: String,
      required: [true, 'Please specify the organization'],
    },
    achievementLevel: {
      type: String,
      enum: ['Institutional', 'State', 'National', 'International'],
      default: 'Institutional',
    },
    startDate: {
      type: String,
    },
    endDate: {
      type: String,
    },
    submittedDate: {
      type: String,
      default: () => new Date().toISOString().split('T')[0],
    },
    skills: {
      type: [String],
      default: [],
    },
    participationType: {
      type: String,
      enum: ['Individual', 'Team Lead', 'Team Member', 'Organizer'],
      default: 'Individual',
    },
    credits: {
      type: Number,
      default: 2,
      min: 0,
      max: 20,
    },
    semester: {
      type: String,
      default: '7th',
    },
    academicYear: {
      type: String,
      default: '2026 - 2027',
    },
    certificateUrl: {
      type: String,
      default: '',
    },
    certificateName: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    reviewerName: {
      type: String,
      default: null,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
    rejectionReason: {
      type: String,
      default: '',
    },
    remarks: {
      type: String,
      default: '',
    },
    embedding: {
      type: [Number],
      default: [],
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

activitySchema.pre('save', async function (next) {
  if (
    this.isNew ||
    this.isModified('title') ||
    this.isModified('description') ||
    this.isModified('category') ||
    this.isModified('skills') ||
    !this.embedding?.length
  ) {
    const text = `${this.title || ''} ${this.category || ''} ${this.organization || ''} ${this.achievementLevel || ''} ${(this.skills || []).join(' ')} ${this.description || ''}`;
    this.embedding = await generateEmbedding(text);
  }
  next();
});

const Activity = mongoose.model('Activity', activitySchema);
export default Activity;
