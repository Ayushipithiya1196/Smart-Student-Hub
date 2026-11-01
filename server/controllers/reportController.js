import Activity from '../models/Activity.js';
import User from '../models/User.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Generate institutional report for date range
// @route   GET /api/v1/admin/reports
// @access  Private (Admin)
export const generateReport = asyncHandler(async (req, res) => {
  const { startDate, endDate, department, status } = req.query;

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

  const activities = await Activity.find(query).sort({ createdAt: -1 });

  const total = activities.length;
  const approved = activities.filter(a => a.status === 'Approved').length;
  const pending = activities.filter(a => a.status === 'Pending').length;
  const rejected = activities.filter(a => a.status === 'Rejected').length;

  res.json({
    success: true,
    summary: {
      total,
      approved,
      pending,
      rejected,
      filters: { startDate, endDate, department, status },
    },
    data: activities,
  });
});

// @desc    Export report data as CSV format
// @route   GET /api/v1/admin/reports/csv
// @access  Private (Admin)
export const exportReportCSV = asyncHandler(async (req, res) => {
  const activities = await Activity.find({}).sort({ createdAt: -1 });

  const headers = ['Activity ID', 'Student Name', 'Student ID', 'Department', 'Title', 'Category', 'Organization', 'Status', 'Submitted Date', 'Reviewer'];
  const rows = activities.map(a => [
    a._id.toString(),
    `"${a.studentName || ''}"`,
    a.studentId || '',
    `"${a.department || ''}"`,
    `"${a.title.replace(/"/g, '""')}"`,
    a.category,
    `"${a.organization.replace(/"/g, '""')}"`,
    a.status,
    a.submittedDate || '',
    `"${a.reviewerName || 'N/A'}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=institutional_activity_report.csv');
  res.status(200).send(csvContent);
});
