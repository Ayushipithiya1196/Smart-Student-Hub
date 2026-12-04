import mongoose from 'mongoose';
import { generateEmbedding } from '../utils/vectorUtils.js';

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

opportunitySchema.pre('save', async function (next) {
  if (
    this.isNew ||
    this.isModified('title') ||
    this.isModified('description') ||
    this.isModified('category') ||
    this.isModified('eligibility') ||
    !this.embedding?.length
  ) {
    const text = `${this.title || ''} ${this.category || ''} ${this.organization || ''} ${this.location || ''} ${this.eligibility || ''} ${this.description || ''}`;
    this.embedding = await generateEmbedding(text);
  }
  next();
});

const Opportunity = mongoose.model('Opportunity', opportunitySchema);
export default Opportunity;
