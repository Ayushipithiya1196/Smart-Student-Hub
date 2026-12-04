import mongoose from 'mongoose';

const systemSettingSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: 'default',
      unique: true,
    },
    collegeName: {
      type: String,
      default: 'ABC Engineering College',
    },
    university: {
      type: String,
      default: 'Gujarat Technological University',
    },
    email: {
      type: String,
      default: 'info@college.edu',
    },
    phone: {
      type: String,
      default: '+91 9876543210',
    },
    website: {
      type: String,
      default: 'www.college.edu',
    },
    address: {
      type: String,
      default: '123 College Road, Ahmedabad, Gujarat',
    },
    academicYear: {
      type: String,
      default: '2026 - 2027',
    },
    gradingScale: {
      type: String,
      default: '10-Point CGPA',
    },
    accreditationBody: {
      type: String,
      default: 'NAAC & NIRF',
    },
    portalPreferences: {
      allowStudentSelfRegistration: { type: Boolean, default: true },
      requireFacultyCertificateVerification: { type: Boolean, default: true },
      publicPortfolioEnabled: { type: Boolean, default: true },
      maintenanceMode: { type: Boolean, default: false },
      minCreditsForHonors: { type: Number, default: 20 },
      maxCreditsPerActivity: { type: Number, default: 10 },
    },
    notificationChannels: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false },
      push: { type: Boolean, default: true },
    },
    integrations: [
      {
        id: { type: String, required: true },
        name: { type: String, required: true },
        type: { type: String, enum: ['LMS', 'ERP', 'University', 'Placement'], required: true },
        endpointUrl: { type: String, default: '' },
        apiKeyMasked: { type: String, default: 'ssh_live_••••••••4f9a' },
        status: { type: String, enum: ['Connected', 'Disconnected', 'Syncing'], default: 'Connected' },
        autoSync: { type: Boolean, default: true },
        lastSyncedAt: { type: String, default: () => new Date().toISOString() },
        recordsSynced: { type: Number, default: 0 },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const SystemSetting = mongoose.model('SystemSetting', systemSettingSchema);
export default SystemSetting;
