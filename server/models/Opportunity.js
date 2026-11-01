import mongoose from 'mongoose';

const opportunitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add an opportunity title'],
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Internship', 'Hackathon', 'Competition', 'Workshop', 'Certification', 'Research', 'Job'],
    },
    organization: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      default: 'Remote / Virtual',
    },
    stipend: {
      type: String,
      default: 'Unpaid / Certificate',
    },
    deadline: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    eligibility: {
      type: String,
      default: 'Open to all Engineering & Tech Students',
    },
    applyUrl: {
      type: String,
      default: 'https://hub.edu/opportunities',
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

const Opportunity = mongoose.model('Opportunity', opportunitySchema);
export default Opportunity;
