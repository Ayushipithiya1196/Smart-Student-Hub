import React, { useState } from "react";
import { useData } from "../../context/DataContext";
import { exportToCSV, formatDate } from "../../utils/helpers";
import {
  FileSpreadsheet,
  Download,
  Printer,
  Filter,
  Building,
  CheckCircle2,
  Clock,
  XCircle,
  Award,
  ShieldCheck,
  Calendar,
  Info
} from "lucide-react";

function AdminReports() {
  const { activities, users } = useData();

  const [academicYearFilter, setAcademicYearFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  const filteredActivities = activities.filter(act => {
    const matchesDept = departmentFilter === "All" || act.department === departmentFilter;
    return matchesDept;
  });

  // Calculate Summary Aggregates
  const totalSubmissions = filteredActivities.length;
  const approvedSubmissions = filteredActivities.filter(a => a.status === "Approved").length;
  const pendingSubmissions = filteredActivities.filter(a => a.status === "Pending").length;
  const rejectedSubmissions = filteredActivities.filter(a => a.status === "Rejected").length;
  const approvalRate = totalSubmissions > 0 ? Math.round((approvedSubmissions / totalSubmissions) * 100) : 0;

  // Department-wise Summary Aggregation
  const deptStats = {};
  filteredActivities.forEach(act => {
    const d = act.department || "Computer Science";
    if (!deptStats[d]) {
      deptStats[d] = { total: 0, approved: 0, pending: 0, rejected: 0 };
    }
    deptStats[d].total += 1;
    if (act.status === "Approved") deptStats[d].approved += 1;
    if (act.status === "Pending") deptStats[d].pending += 1;
    if (act.status === "Rejected") deptStats[d].rejected += 1;
  });

  const deptTableRows = Object.keys(deptStats).map(dept => ({
    Department: dept,
    TotalSubmissions: deptStats[dept].total,
    Approved: deptStats[dept].approved,
    Pending: deptStats[dept].pending,
    Rejected: deptStats[dept].rejected,
    ApprovalRate: `${Math.round((deptStats[dept].approved / deptStats[dept].total) * 100)}%`
  }));

  const handleExportCSV = () => {
    const exportData = filteredActivities.map(a => ({
      ID: a.id,
      StudentName: a.studentName,
      StudentID: a.studentId,
      Department: a.department,
      Title: a.title,
      Category: a.category,
      Organization: a.organization,
      Level: a.level,
      StartDate: a.startDate,
      EndDate: a.endDate,
      Status: a.status,
      VerifiedBy: a.verifiedBy || "N/A",
      Remarks: a.remarks || ""
    }));

    exportToCSV(exportData, `Smart_Student_Hub_HEI_Report_${new Date().toISOString().split("T")[0]}.csv`);
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Institutional Reports & Analytics</h1>
          <p className="text-xs text-slate-500">Configurable HEI summary reports for academic audits and departmental reviews</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrintReport}
            className="py-2.5 px-4 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold text-xs rounded-xl flex items-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>Print Report</span>
          </button>
          <button
            onClick={handleExportCSV}
            className="py-2.5 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-600/20 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export to CSV</span>
          </button>
        </div>
      </div>

      {/* Institutional Disclaimer Banner */}
      <div className="bg-blue-50 border border-blue-200 p-4 rounded-2xl text-xs text-blue-900 flex items-center gap-3">
        <Info className="w-5 h-5 text-blue-600 shrink-0" />
        <span>
          <strong>Configurable Institutional Reporting Engine:</strong> This report organizes internal higher education student achievement metrics. Present as standard HEI documentation.
        </span>
      </div>

      {/* Filter Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3 print:hidden">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:ring-2 focus:ring-indigo-600"
          >
            <option value="All">All Departments</option>
            <option value="Computer Science & Engineering">Computer Science</option>
            <option value="Electronics & Communication">Electronics</option>
            <option value="Mechanical Engineering">Mechanical</option>
          </select>

          <select
            value={academicYearFilter}
            onChange={(e) => setAcademicYearFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:ring-2 focus:ring-indigo-600"
          >
            <option value="All">Academic Year: 2024-2025</option>
            <option value="2023-2024">Academic Year: 2023-2024</option>
          </select>
        </div>

        <span className="text-xs text-slate-400 font-medium">
          Generated on {new Date().toLocaleDateString()}
        </span>
      </div>

      {/* Printable Report Canvas */}
      <div className="space-y-6 print:p-0">
        {/* Metric Cards Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-1">
            <span className="text-xs font-semibold text-slate-500">Total Activity Submissions</span>
            <p className="text-2xl font-extrabold text-slate-900">{totalSubmissions}</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-1">
            <span className="text-xs font-semibold text-slate-500">Faculty Verified</span>
            <p className="text-2xl font-extrabold text-emerald-600">{approvedSubmissions}</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-1">
            <span className="text-xs font-semibold text-slate-500">Pending Verification</span>
            <p className="text-2xl font-extrabold text-amber-600">{pendingSubmissions}</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-1">
            <span className="text-xs font-semibold text-slate-500">Verification Efficiency Rate</span>
            <p className="text-2xl font-extrabold text-indigo-600">{approvalRate}%</p>
          </div>
        </div>

        {/* Department Breakdown Table */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Building className="w-4 h-4 text-indigo-600" /> Departmental Submission & Approval Summary
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-3">Department Name</th>
                  <th className="p-3">Total Submissions</th>
                  <th className="p-3">Approved</th>
                  <th className="p-3">Pending</th>
                  <th className="p-3">Rejected</th>
                  <th className="p-3">Approval Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {deptTableRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">{row.Department}</td>
                    <td className="p-3 font-semibold">{row.TotalSubmissions}</td>
                    <td className="p-3 font-bold text-emerald-600">{row.Approved}</td>
                    <td className="p-3 text-amber-600 font-medium">{row.Pending}</td>
                    <td className="p-3 text-rose-600 font-medium">{row.Rejected}</td>
                    <td className="p-3 font-bold text-indigo-600">{row.ApprovalRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminReports;
