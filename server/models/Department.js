import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Department name is required'],
      unique: true,
      trim: true,
    },
    code: {
      type: String,
      default: 'DEPT',
      trim: true,
    },
    hod: {
      type: String,
      required: [true, 'Head of Department is required'],
      trim: true,
    },
    studentsCount: {
      type: Number,
      default: 0,
    },
    facultyCount: {
      type: Number,
      default: 0,
    },
    accreditationStatus: {
      type: String,
      enum: ['NAAC Accredited', 'NBA Accredited', 'Under Review'],
      default: 'NAAC Accredited',
    },
  },
  {
    timestamps: true,
  }
);

const Department = mongoose.model('Department', departmentSchema);
export default Department;
