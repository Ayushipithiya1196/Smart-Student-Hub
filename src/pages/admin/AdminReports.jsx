import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/adminReports.css";
import { useData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import { exportToCSV } from "../../utils/helpers";
import { generateStudentPortfolioPDF } from "../../utils/pdfGenerator";

import DashboardCard from "../../components/DashboardCard";
import PerformanceChart from "../../components/PerformanceChart";
import CertificatePieChart from "../../components/CertificatePieChart";
import ActivityBarChart from "../../components/ActivityBarChart";

import {
  FiUsers,
  FiUserCheck,
  FiLayers,
  FiAward,
  FiBookOpen,
  FiDownload,
  FiFileText,
} from "react-icons/fi";

function AdminReports() {
  const { activities, users, certificates, departments, showToast } = useData();
  const { user } = useAuth();

  const [deptFilter, setDeptFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredActivities = activities.filter((a) => {
    const matchDept =
      deptFilter === "All" ||
      (a.department || "").toLowerCase().includes(deptFilter.toLowerCase());
    const matchStatus = statusFilter === "All" || a.status === statusFilter;
    return matchDept && matchStatus;
  });

  const approvedActs = filteredActivities.filter((a) => a.status === "Approved");
  const totalCredits = approvedActs.reduce((sum, a) => sum + (Number(a.credits) || 2), 0);

  // NAAC / NIRF Criterion Metrics
  const naacC1 = filteredActivities.filter((a) => ["Online Course", "Certification", "Workshop", "Seminar"].includes(a.category)).length;
  const naacC3 = filteredActivities.filter((a) => ["Research", "Hackathon", "Conference", "Competition"].includes(a.category)).length;
  const naacC5 = filteredActivities.filter((a) => ["Internship", "Leadership"].includes(a.category)).length;
  const naacC7 = filteredActivities.filter((a) => ["Volunteering", "Community Service", "Cultural Activity", "Sports"].includes(a.category)).length;

  const handleExportCSV = () => {
    const reportData = filteredActivities.map((a) => ({
      Title: a.title,
      Category: a.category,
      Level: a.achievementLevel || "Institutional",
      Credits: a.credits || 2,
      StudentName: a.studentName || "Alex Rivera",
      StudentID: a.studentId || "CS2022045",
      Department: a.department || "Computer Science & Engineering",
      Status: a.status || "Approved",
      SubmittedDate: a.submittedDate || a.startDate || "2026-10-10",
      VerifiedBy: a.reviewerName || a.verifiedBy || "N/A",
    }));

    exportToCSV(reportData, `NAAC_NIRF_Compliance_Report_${Date.now()}.csv`);
    showToast("NAAC / AICTE / NIRF CSV report exported!", "success");
  };

  const handleExportPDF = () => {
    generateStudentPortfolioPDF(
      {
        ...user,
        fullName: "Institutional Audit Summary (NAAC / NIRF)",
        studentId: `RECORDS: ${filteredActivities.length}`,
        department: deptFilter === "All" ? "All HEI Departments" : deptFilter,
        course: `Total Verified Credits Awarded: ${totalCredits}`,
      },
      filteredActivities,
      certificates
    );
    showToast("Institutional PDF report downloaded!", "success");
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>NAAC / AICTE / NIRF Reports & Analytics</h1>
        <p>Audit student participation, verify institutional metrics, and export compliance datasets.</p>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6 flex flex-wrap items-center gap-3">
        <select
          value={deptFilter}
          onChange={(e) => setDeptFilter(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700"
        >
          <option value="All">All Departments</option>
          {(departments || []).map((d) => (
            <option key={d.id || d._id} value={d.name}>{d.name}</option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700"
        >
          <option value="All">All Verification Statuses</option>
          <option value="Approved">Approved Only</option>
          <option value="Pending">Pending Only</option>
          <option value="Rejected">Rejected Only</option>
        </select>

        <span className="text-xs text-slate-500 ml-auto font-medium">
          Showing <strong>{filteredActivities.length}</strong> records • <strong>{totalCredits}</strong> verified credits
        </span>
      </div>

      <div className="dashboard-grid">
        <DashboardCard
          title="Students"
          value={users.filter((u) => u.role === "student").length}
          growth="Enrolled"
          color="#2563EB"
          icon={<FiUsers />}
        />
        <DashboardCard
          title="Faculty Verifiers"
          value={users.filter((u) => u.role === "faculty").length}
          growth="Active"
          color="#10B981"
          icon={<FiUserCheck />}
        />
        <DashboardCard
          title="Departments"
          value={(departments || []).length}
          growth="NAAC/NBA"
          color="#8B5CF6"
          icon={<FiLayers />}
        />
        <DashboardCard
          title="Certificates"
          value={certificates.length}
          growth="Verified"
          color="#F59E0B"
          icon={<FiAward />}
        />
        <DashboardCard
          title="Filtered Records"
          value={filteredActivities.length}
          growth={`${approvedActs.length} Approved`}
          color="#EF4444"
          icon={<FiBookOpen />}
        />
      </div>

      {/* NAAC / NIRF Criterion Summary */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm my-6">
        <h2 className="text-base font-bold text-slate-900 mb-4">NAAC / NIRF Accreditation Criterion Breakdown</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
            <span className="text-[11px] font-bold text-blue-700 uppercase">Criterion 1 • Curricular & MOOCs</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{naacC1}</p>
            <p className="text-xs text-slate-600 mt-0.5">Workshops, Seminars, MOOCs & Certifications</p>
          </div>
          <div className="p-4 rounded-xl bg-purple-50 border border-purple-100">
            <span className="text-[11px] font-bold text-purple-700 uppercase">Criterion 3 • Research & Innovation</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{naacC3}</p>
            <p className="text-xs text-slate-600 mt-0.5">Conferences, Research, Hackathons & Contests</p>
          </div>
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
            <span className="text-[11px] font-bold text-emerald-700 uppercase">Criterion 5 • Student Progression</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{naacC5}</p>
            <p className="text-xs text-slate-600 mt-0.5">Internships, Placements & Leadership Roles</p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
            <span className="text-[11px] font-bold text-amber-700 uppercase">Criterion 7 • Extension & NSS</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{naacC7}</p>
            <p className="text-xs text-slate-600 mt-0.5">Community Service, Volunteering, Sports & Culture</p>
          </div>
        </div>
      </div>

      <div className="middle-section">
        <PerformanceChart />
        <CertificatePieChart />
      </div>

      <div className="middle-section">
        <ActivityBarChart />
      </div>

      <div className="export-card">
        <h2>Export Institutional Compliance Reports</h2>
        <p style={{ color: "#64748B", marginBottom: "16px", fontSize: "14px" }}>
          Generate verified activity records and audit summaries ready for NAAC, AICTE, NIRF, and internal quality assurance (IQAC) submissions.
        </p>

        <div className="export-buttons">
          <button className="pdf-btn" onClick={handleExportPDF} style={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px" }}>
            <FiFileText /> Export PDF Audit Report
          </button>

          <button className="excel-btn" onClick={handleExportCSV} style={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px" }}>
            <FiDownload /> Export Excel / CSV
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AdminReports;
