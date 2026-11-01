import Activity from '../models/Activity.js';
import User from '../models/User.js';

export const generateStudentPortfolioService = async (studentUserId) => {
  const student = await User.findById(studentUserId).select('-password');
  if (!student) {
    throw new Error('Student record not found');
  }

  // Filter ONLY Approved activities for the verified portfolio
  const approvedActivities = await Activity.find({
    student: studentUserId,
    status: 'Approved',
  }).sort({ startDate: -1 });

  // Consolidate unique skills across all approved activities
  const allSkillsSet = new Set(student.skills || []);
  approvedActivities.forEach(act => {
    if (Array.isArray(act.skills)) {
      act.skills.forEach(s => allSkillsSet.add(s));
    }
  });

  // Calculate metrics
  const totalApproved = approvedActivities.length;
  const categoriesCount = {};
  approvedActivities.forEach(act => {
    categoriesCount[act.category] = (categoriesCount[act.category] || 0) + 1;
  });

  return {
    studentInfo: {
      fullName: student.fullName,
      email: student.email,
      studentId: student.studentId || 'CS2022045',
      department: student.department || 'Computer Science & Engineering',
      course: student.course || 'B.Tech Computer Science',
      academicYear: student.academicYear || '4th Year (2025)',
      semester: student.semester || '7th',
      profileImage: student.profileImage,
      bio: student.bio,
    },
    summaryMetrics: {
      totalApprovedRecords: totalApproved,
      categoriesCount,
    },
    skills: Array.from(allSkillsSet),
    verifiedAchievements: approvedActivities,
    generatedAt: new Date().toISOString(),
  };
};
