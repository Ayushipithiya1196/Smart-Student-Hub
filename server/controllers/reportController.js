import Activity from '../models/Activity.js';
import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Generate institutional report & NAAC/AICTE/NIRF metrics
// @route   GET /api/v1/reports
// @access  Private (Admin / Faculty)
export const generateReport = asyncHandler(async (req, res) => {
  const { startDate, endDate, department, status, category } = req.query;

  let query = {};

  if (startDate || endDate) {
    query.createdAt = {};
    if (startDate) query.createdAt.$gte = new Date(startDate);
    if (endDate) query.createdAt.$lte = new Date(endDate);
  }

  if (department && department !== 'all') {
    query.department = new RegExp(department, 'i');
  }

  if (status && status !== 'all') {
    query.status = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
  }

  if (category && category !== 'all') {
    query.category = new RegExp(category, 'i');
  }

  const activities = await Activity.find(query).sort({ createdAt: -1 });
  const totalStudents = await User.countDocuments({ role: 'student' });

  const total = activities.length;
  const approved = activities.filter(a => a.status === 'Approved').length;
  const pending = activities.filter(a => a.status === 'Pending').length;
  const rejected = activities.filter(a => a.status === 'Rejected').length;
  const totalCreditsAwarded = activities
    .filter(a => a.status === 'Approved')
    .reduce((sum, a) => sum + (Number(a.credits) || 2), 0);

  // NAAC / NIRF Criterion Breakdown
  const naacCriteria = {
    criterion1_curricularMOOCs: activities.filter(a => ['Online Course', 'Certification', 'Workshop', 'Seminar'].includes(a.category)).length,
    criterion3_researchInnovation: activities.filter(a => ['Research', 'Hackathon', 'Conference', 'Competition'].includes(a.category)).length,
    criterion5_studentProgression: activities.filter(a => ['Internship', 'Leadership'].includes(a.category)).length,
    criterion7_extensionCommunity: activities.filter(a => ['Volunteering', 'Community Service', 'Cultural Activity', 'Sports'].includes(a.category)).length,
  };

  const levelBreakdown = {
    Institutional: activities.filter(a => a.achievementLevel === 'Institutional').length,
    State: activities.filter(a => a.achievementLevel === 'State').length,
    National: activities.filter(a => a.achievementLevel === 'National').length,
    International: activities.filter(a => a.achievementLevel === 'International').length,
  };

  res.json({
    success: true,
    summary: {
      total,
      approved,
      pending,
      rejected,
      totalStudents,
      totalCreditsAwarded,
      approvalRate: total > 0 ? Math.round((approved / total) * 100) : 0,
      naacCriteria,
      levelBreakdown,
      filters: { startDate, endDate, department, status, category },
    },
    data: activities,
  });
});

// @desc    Export report data as CSV format
// @route   GET /api/v1/reports/csv
// @access  Private (Admin / Faculty)
export const exportReportCSV = asyncHandler(async (req, res) => {
  const { department, status } = req.query;
  const query = {};
  if (department && department !== 'all') query.department = new RegExp(department, 'i');
  if (status && status !== 'all') query.status = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();

  const activities = await Activity.find(query).sort({ createdAt: -1 });

  const headers = [
    'Activity ID',
    'Student Name',
    'Student ID',
    'Department',
    'Title',
    'Category',
    'Level',
    'Credits',
    'Organization',
    'Status',
    'Submitted Date',
    'Reviewer',
  ];
  const rows = activities.map(a => [
    a._id.toString(),
    `"${(a.studentName || '').replace(/"/g, '""')}"`,
    a.studentId || '',
    `"${(a.department || '').replace(/"/g, '""')}"`,
    `"${(a.title || '').replace(/"/g, '""')}"`,
    a.category,
    a.achievementLevel || 'Institutional',
    a.credits || 2,
    `"${(a.organization || '').replace(/"/g, '""')}"`,
    a.status,
    a.submittedDate || '',
    `"${(a.reviewerName || 'N/A').replace(/"/g, '""')}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=institutional_activity_report.csv');
  res.status(200).send(csvContent);
});
