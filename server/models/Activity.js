import mongoose from 'mongoose';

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
  },
  {
    timestamps: true,
  }
);

const Activity = mongoose.model('Activity', activitySchema);
export default Activity;
