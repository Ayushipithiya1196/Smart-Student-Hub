import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import User from '../models/User.js';
import Activity from '../models/Activity.js';
import Opportunity from '../models/Opportunity.js';
import Notification from '../models/Notification.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/smart_student_hub');
    console.log(`✅ MongoDB Connected for Seeding: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Connection Error: ${error.message}`);
    process.exit(1);
  }
};

const seedData = async () => {
  await connectDB();

  try {
    console.log('🧹 Clearing existing database collections...');
    await User.deleteMany({});
    await Activity.deleteMany({});
    await Opportunity.deleteMany({});
    await Notification.deleteMany({});

    console.log('👤 Seeding default users...');
    const student = await User.create({
      fullName: 'Alex Rivera',
      email: 'student@demo.com',
      password: 'password123',
      role: 'student',
      studentId: 'CS2022045',
      enrollmentNumber: 'EN2022-8921',
      department: 'Computer Science & Engineering',
      course: 'B.Tech Computer Science',
      academicYear: '4th Year (2025)',
      semester: '7th',
      skills: ['React', 'Node.js', 'Python', 'Machine Learning', 'UI Design'],
      interests: ['Artificial Intelligence', 'Open Source', 'Hackathons'],
      bio: 'Final year CSE undergraduate passionate about full-stack web applications and AI research.',
    });

    const faculty = await User.create({
      fullName: 'Dr. Robert Chen',
      email: 'faculty@demo.com',
      password: 'password123',
      role: 'faculty',
      facultyId: 'FAC-1029',
      department: 'Computer Science & Engineering',
      designation: 'Associate Professor & Academic Verifier',
      bio: 'Lead coordinator for student activity verification & undergraduate research programs.',
    });

    const admin = await User.create({
      fullName: 'Administrator Head',
      email: 'admin@demo.com',
      password: 'password123',
      role: 'admin',
      adminId: 'ADM-001',
      department: 'HEI Executive Administration',
      designation: 'Dean of Student Affairs & Platform Administrator',
    });

    console.log('📌 Seeding sample student activities...');
    const act1 = await Activity.create({
      student: student._id,
      studentName: student.fullName,
      studentId: student.studentId,
      department: student.department,
      title: 'Smart India Hackathon 2025 Grand Winner',
      description: 'Built a decentralized AI-driven agriculture yield predictor under 36 hours continuous coding session. Awarded 1st place nationwide.',
      category: 'Hackathon',
      organization: 'Ministry of Education & AICTE',
      achievementLevel: 'National',
      startDate: '2025-02-10',
      endDate: '2025-02-12',
      skills: ['React', 'Python', 'TensorFlow', 'Problem Solving'],
      participationType: 'Team Lead',
      status: 'Approved',
      reviewedBy: faculty._id,
      reviewerName: faculty.fullName,
      reviewedAt: new Date(),
      remarks: 'Verified against official SIH certificate and event documentation.',
      certificateName: 'SIH2025_Winner_Certificate.pdf',
      certificateUrl: '/uploads/sample_sih_certificate.pdf',
    });

    const act2 = await Activity.create({
      student: student._id,
      studentName: student.fullName,
      studentId: student.studentId,
      department: student.department,
      title: 'AWS Certified Solutions Architect Associate',
      description: 'Completed comprehensive exam for designing cloud architecture, security, and high availability systems on Amazon Web Services.',
      category: 'Certification',
      organization: 'Amazon Web Services (AWS)',
      achievementLevel: 'International',
      startDate: '2025-01-15',
      endDate: '2025-01-15',
      skills: ['Cloud Computing', 'AWS', 'System Design', 'DevOps'],
      participationType: 'Individual',
      status: 'Approved',
      reviewedBy: faculty._id,
      reviewerName: faculty.fullName,
      reviewedAt: new Date(),
      remarks: 'Validated credential verification code with AWS Certification Portal.',
      certificateName: 'AWS_Solutions_Architect_Cert.pdf',
      certificateUrl: '/uploads/sample_aws_cert.pdf',
    });

    const act3 = await Activity.create({
      student: student._id,
      studentName: student.fullName,
      studentId: student.studentId,
      department: student.department,
      title: 'Google Summer of Code (GSoC) Contributor',
      description: 'Contributed 350+ commits to open-source UI component library for web accessibility compliance.',
      category: 'Internship',
      organization: 'Google Open Source Foundation',
      achievementLevel: 'International',
      startDate: '2024-05-15',
      endDate: '2024-08-20',
      skills: ['JavaScript', 'Open Source', 'Git', 'Accessibility'],
      participationType: 'Individual',
      status: 'Pending',
    });

    console.log('💼 Seeding opportunities...');
    await Opportunity.create([
      {
        title: 'Software Development Engineering Intern',
        category: 'Internship',
        organization: 'Microsoft R&D India',
        location: 'Hyderabad / Remote',
        stipend: '₹85,000 / month',
        deadline: '2026-11-15',
        description: '3-month summer internship for 3rd and 4th year CSE/IT students working on distributed systems and cloud APIs.',
        eligibility: 'B.Tech CSE/IT with CGPA > 8.0',
        applyUrl: 'https://careers.microsoft.com/students',
      },
      {
        title: 'National Student AI & Innovation Challenge 2026',
        category: 'Hackathon',
        organization: 'NITI Aayog & Google Cloud',
        location: 'Virtual + New Delhi Finals',
        stipend: 'Prize pool of ₹10,000,000',
        deadline: '2026-10-30',
        description: 'Build novel Generative AI applications for healthcare, agriculture, or clean energy.',
        eligibility: 'Open to all HEI undergraduate and postgraduate students in India',
        applyUrl: 'https://innovateindia.mygov.in',
      },
    ]);

    console.log('🔔 Seeding initial notifications...');
    await Notification.create([
      {
        recipient: student._id,
        title: 'Achievement Verified! 🎉',
        message: `Your submission "Smart India Hackathon 2025 Grand Winner" was approved by ${faculty.fullName}.`,
        type: 'success',
        relatedActivity: act1._id,
        link: '/student/activities',
      },
      {
        recipient: student._id,
        title: 'New Verification Request Submitted 📩',
        message: 'Your Google Summer of Code submission has been routed to faculty queue.',
        type: 'info',
        relatedActivity: act3._id,
        link: '/student/activities',
      },
    ]);

    console.log(`
    ======================================================
    🎉 Database Seeded Successfully!
    ======================================================
    🔑 Credentials:
       - Student: student@demo.com / password123
       - Faculty: faculty@demo.com / password123
       - Admin:   admin@demo.com   / password123
    ======================================================
    `);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during database seeding:', error);
    process.exit(1);
  }
};

seedData();
