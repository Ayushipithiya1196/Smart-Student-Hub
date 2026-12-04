import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import User from '../models/User.js';
import Activity from '../models/Activity.js';
import Certificate from '../models/Certificate.js';
import Department from '../models/Department.js';
import Opportunity from '../models/Opportunity.js';
import Notification from '../models/Notification.js';
import SystemSetting from '../models/SystemSetting.js';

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
    await Certificate.deleteMany({});
    await Department.deleteMany({});
    await Opportunity.deleteMany({});
    await Notification.deleteMany({});
    await SystemSetting.deleteMany({});

    console.log('🏛️ Seeding departments & system settings...');
    await Department.create([
      { name: 'Computer Science & Engineering', code: 'CSE', hod: 'Dr. Mehta', studentsCount: 180, facultyCount: 22, accreditationStatus: 'NAAC Accredited' },
      { name: 'Information Technology', code: 'IT', hod: 'Dr. Shah', studentsCount: 140, facultyCount: 16, accreditationStatus: 'NBA Accredited' },
      { name: 'AI & Data Science', code: 'AIDS', hod: 'Dr. Patel', studentsCount: 110, facultyCount: 14, accreditationStatus: 'NAAC Accredited' },
      { name: 'Mechanical Engineering', code: 'ME', hod: 'Dr. Joshi', studentsCount: 150, facultyCount: 20, accreditationStatus: 'NAAC Accredited' },
    ]);

    await SystemSetting.create({
      key: 'default',
      collegeName: 'ABC Engineering College',
      university: 'Gujarat Technological University',
      email: 'info@college.edu',
      phone: '+91 9876543210',
      website: 'www.college.edu',
      address: '123 College Road, Ahmedabad, Gujarat',
      academicYear: '2026 - 2027',
      integrations: [
        { id: 'int-moodle', name: 'Moodle / Campus LMS', type: 'LMS', endpointUrl: 'https://lms.hei-campus.edu/webservice/rest', apiKeyMasked: 'mdl_live_••••••••82a1', status: 'Connected', autoSync: true, recordsSynced: 142 },
        { id: 'int-erp', name: 'University Academic ERP', type: 'ERP', endpointUrl: 'https://erp.gtu-portal.edu/api/v2/students', apiKeyMasked: 'erp_prod_••••••••19c4', status: 'Connected', autoSync: true, recordsSynced: 520 },
        { id: 'int-nad', name: 'ABC / DigiLocker Credits', type: 'University', endpointUrl: 'https://api.nad.gov.in/abc/v1/credits', apiKeyMasked: 'abc_gov_••••••••51e9', status: 'Connected', autoSync: false, recordsSynced: 88 },
      ],
    });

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
      cgpa: 8.95,
      attendancePercentage: 92,
      creditsEarned: 12,
      phone: '+91 98765 43210',
      address: 'Ahmedabad, Gujarat, India',
      skills: ['React', 'Node.js', 'Python', 'Machine Learning', 'AWS', 'UI Design'],
      interests: ['Artificial Intelligence', 'Open Source', 'Hackathons'],
      bio: 'Final year CSE undergraduate passionate about full-stack web applications and AI research.',
      socialLinks: {
        github: 'https://github.com/alexrivera',
        linkedin: 'https://linkedin.com/in/alexrivera',
        portfolio: 'https://alexrivera.dev',
      },
      projects: [
        { title: 'Smart Student Hub', description: 'Centralized HEI student achievement & verification platform.', githubUrl: 'https://github.com/alexrivera/smart-student-hub', liveUrl: 'https://smart-student-hub.demo' },
        { title: 'AgriYield AI Predictor', description: 'SIH 2025 winning crop advisory app using TensorFlow & React.', githubUrl: 'https://github.com/alexrivera/agriyield-ai', liveUrl: '' },
      ],
    });

    const student2 = await User.create({
      fullName: 'Priya Sharma',
      email: 'priya@demo.com',
      password: 'password123',
      role: 'student',
      studentId: 'CS2022089',
      enrollmentNumber: 'EN2022-8944',
      department: 'Information Technology',
      course: 'B.Tech Information Technology',
      academicYear: '3rd Year (2026)',
      semester: '5th',
      cgpa: 9.15,
      attendancePercentage: 95,
      creditsEarned: 6,
      skills: ['Python', 'SQL', 'Tableau', 'Scikit-learn'],
      bio: 'Data analytics enthusiast & competitive coder.',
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
      credits: 4,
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
      credits: 4,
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
      credits: 4,
      skills: ['JavaScript', 'Open Source', 'Git', 'Accessibility'],
      participationType: 'Individual',
      status: 'Pending',
    });

    const act4 = await Activity.create({
      student: student._id,
      studentName: student.fullName,
      studentId: student.studentId,
      department: student.department,
      title: 'IEEE International Conference on AI & Cloud Computing',
      description: 'Presented research paper on federated learning for campus edge IoT networks.',
      category: 'Conference',
      organization: 'IEEE India Council',
      achievementLevel: 'International',
      startDate: '2025-03-04',
      endDate: '2025-03-06',
      credits: 4,
      skills: ['Research', 'Federated Learning', 'Technical Writing'],
      participationType: 'Individual',
      status: 'Approved',
      reviewedBy: faculty._id,
      reviewerName: faculty.fullName,
      reviewedAt: new Date(),
      remarks: 'Conference proceedings ISBN & presentation certificate verified.',
      certificateName: 'IEEE_Conference_Paper.pdf',
      certificateUrl: '/uploads/sample_ieee_conf.pdf',
    });

    const act5 = await Activity.create({
      student: student2._id,
      studentName: student2.fullName,
      studentId: student2.studentId,
      department: student2.department,
      title: 'NSS Rural Digital Literacy & Community Service Camp',
      description: 'Conducted 5-day community service workshop on cyber hygiene and UPI literacy for 120+ citizens.',
      category: 'Community Service',
      organization: 'NSS University Unit',
      achievementLevel: 'State',
      startDate: '2025-01-20',
      endDate: '2025-01-25',
      credits: 3,
      skills: ['Community Engagement', 'Teaching'],
      participationType: 'Organizer',
      status: 'Pending',
    });

    await Certificate.create([
      {
        activity: act1._id,
        student: student._id,
        originalFileName: 'SIH2025_Winner_Certificate.pdf',
        storedFileName: 'sample_sih_certificate.pdf',
        fileUrl: '/uploads/sample_sih_certificate.pdf',
        mimeType: 'application/pdf',
        fileSize: 1843200,
      },
      {
        activity: act2._id,
        student: student._id,
        originalFileName: 'AWS_Solutions_Architect_Cert.pdf',
        storedFileName: 'sample_aws_cert.pdf',
        fileUrl: '/uploads/sample_aws_cert.pdf',
        mimeType: 'application/pdf',
        fileSize: 2457600,
      },
    ]);

    console.log('💼 Seeding opportunities...');
    await Opportunity.create([
      {
        title: 'Software Development Engineering Intern',
        category: 'Internship',
        organization: 'Microsoft R&D India',
        location: 'Hyderabad / Remote',
        stipend: '₹85,000 / month',
        deadline: '2026-12-25',
        description: '3-month summer internship for 3rd and 4th year CSE/IT students working on distributed systems and cloud APIs.',
        eligibility: 'B.Tech CSE/IT with CGPA > 8.0',
        applyUrl: 'https://careers.microsoft.com/students',
      },
      {
        title: 'National Student AI & Innovation Challenge 2026',
        category: 'Hackathon',
        organization: 'NITI Aayog & Google Cloud',
        location: 'Virtual + New Delhi Finals',
        stipend: 'Prize pool of ₹10,00,000',
        deadline: '2026-12-20',
        description: 'Build novel Generative AI applications for healthcare, agriculture, or clean energy.',
        eligibility: 'Open to all HEI undergraduate and postgraduate students in India',
        applyUrl: 'https://innovateindia.mygov.in',
      },
      {
        title: 'Cloud Architecture & DevOps Bootcamp',
        category: 'Workshop',
        organization: 'AWS Academy & IEEE',
        location: 'Campus Auditorium / Hybrid',
        stipend: '2 Academic Credits + Free Certificate',
        deadline: '2026-12-18',
        description: 'Hands-on 3-day institutional workshop on Docker, Kubernetes, and AWS Cloud Practitioner preparation.',
        eligibility: 'All Engineering Students',
        applyUrl: 'https://aws.amazon.com/training',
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
        link: '/activities',
      },
      {
        recipient: student._id,
        title: 'New Verification Request Submitted 📩',
        message: 'Your Google Summer of Code submission has been routed to faculty queue.',
        type: 'info',
        relatedActivity: act3._id,
        link: '/activities',
      },
      {
        recipient: faculty._id,
        title: 'Pending Activity Reviews ⏳',
        message: '2 student submissions (Alex Rivera, Priya Sharma) await your verification.',
        type: 'info',
        relatedActivity: act5._id,
        link: '/activity-approval',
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
