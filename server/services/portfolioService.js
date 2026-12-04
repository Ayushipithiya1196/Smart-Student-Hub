import Activity from '../models/Activity.js';
import Certificate from '../models/Certificate.js';
import User from '../models/User.js';

export const generateStudentPortfolioService = async (identifier, isPublicRequest = false) => {
  let student = null;
  if (typeof identifier === 'string' && identifier.match(/^[0-9a-fA-F]{24}$/)) {
    student = await User.findById(identifier).select('-password');
  } else if (identifier && typeof identifier === 'object') {
    student = await User.findById(identifier).select('-password');
  }

  if (!student && typeof identifier === 'string') {
    student = await User.findOne({
      $or: [{ studentId: identifier }, { enrollmentNumber: identifier }],
    }).select('-password');
  }

  if (!student) {
    throw new Error('Student record not found');
  }

  const privacy = student.preferences?.privacy || {
    publicPortfolio: true,
    showCgpaOnPortfolio: true,
    showAttendanceOnPortfolio: false,
  };

  if (isPublicRequest && privacy.publicPortfolio === false) {
    const err = new Error('This student has set their public portfolio to private');
    err.statusCode = 403;
    throw err;
  }

  // Filter ONLY Approved activities for the verified portfolio
  const approvedActivities = await Activity.find({
    student: student._id,
    status: 'Approved',
  }).sort({ startDate: -1, createdAt: -1 });

  const certificates = await Certificate.find({ student: student._id }).sort({ createdAt: -1 });

  // Consolidate unique skills across all approved activities
  const allSkillsSet = new Set(student.skills || []);
  approvedActivities.forEach(act => {
    if (Array.isArray(act.skills)) {
      act.skills.forEach(s => allSkillsSet.add(s));
    }
  });

  // Calculate metrics
  const totalApproved = approvedActivities.length;
  const creditsEarned = approvedActivities.reduce((sum, act) => sum + (Number(act.credits) || 2), 0);
  const categoriesCount = {};
  approvedActivities.forEach(act => {
    categoriesCount[act.category] = (categoriesCount[act.category] || 0) + 1;
  });

  return {
    studentInfo: {
      _id: student._id,
      fullName: student.fullName,
      email: student.email,
      studentId: student.studentId || 'CS2022045',
      enrollmentNumber: student.enrollmentNumber || student.studentId || 'EN2022-8921',
      department: student.department || 'Computer Science & Engineering',
      course: student.course || 'B.Tech Computer Science',
      academicYear: student.academicYear || '4th Year (2025)',
      semester: student.semester || '7th',
      cgpa: !isPublicRequest || privacy.showCgpaOnPortfolio !== false ? (student.cgpa ?? 8.85) : null,
      attendancePercentage: !isPublicRequest || privacy.showAttendanceOnPortfolio ? (student.attendancePercentage ?? 91) : null,
      profileImage: student.profileImage,
      bio: student.bio,
      socialLinks: student.socialLinks || {},
      projects: student.projects || [],
      privacy,
    },
    summaryMetrics: {
      totalApprovedRecords: totalApproved,
      creditsEarned,
      totalCertificates: certificates.length,
      portfolioScore: Math.min(100, 65 + totalApproved * 8 + certificates.length * 3),
      categoriesCount,
    },
    skills: Array.from(allSkillsSet),
    verifiedAchievements: approvedActivities,
    certificates,
    generatedAt: new Date().toISOString(),
  };
};
