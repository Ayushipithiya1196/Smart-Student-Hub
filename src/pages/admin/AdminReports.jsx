import React from "react";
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
  const { activities, users, certificates } = useData();
  const { user } = useAuth();

  const handleExportCSV = () => {
    const reportData = activities.map((a) => ({
      Title: a.title,
      Category: a.category,
      StudentName: a.studentName || "Alex Rivera",
      Department: a.department || "Computer Science",
      Status: a.status || "Approved",
      SubmittedDate: a.submittedDate || a.date || "2026-10-10"
    }));

    exportToCSV(reportData, `HEI_Student_Activities_Report_${Date.now()}.csv`);
  };

  const handleExportPDF = () => {
    generateStudentPortfolioPDF(user, activities, certificates);
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>Reports & Analytics</h1>
        <p>View complete system analytics and export institutional compliance records.</p>
      </div>

      <div className="dashboard-grid">
        <DashboardCard
          title="Students"
          value={users.filter(u => u.role === "student").length || 520}
          growth="+20"
          color="#2563EB"
          icon={<FiUsers />}
        />

        <DashboardCard
          title="Faculty"
          value={users.filter(u => u.role === "faculty").length || 45}
          growth="+2"
          color="#10B981"
          icon={<FiUserCheck />}
        />

        <DashboardCard
          title="Departments"
          value="8"
          growth="+1"
          color="#8B5CF6"
          icon={<FiLayers />}
        />

        <DashboardCard
          title="Certificates"
          value={certificates.length || 1245}
          growth="+35"
          color="#F59E0B"
          icon={<FiAward />}
        />

        <DashboardCard
          title="Activities"
          value={activities.length || 380}
          growth="+15"
          color="#EF4444"
          icon={<FiBookOpen />}
        />
      </div>

      <div className="middle-section">
        <PerformanceChart />
        <CertificatePieChart />
      </div>

      <div className="middle-section">
        <ActivityBarChart />
      </div>

      <div className="export-card">
        <h2>Export Institutional Reports</h2>
        <p style={{ color: "#64748B", marginBottom: "16px", fontSize: "14px" }}>
          Generate accredited activity records, audit summaries, and spreadsheet spreadsheets for NAAC / NBA compliance.
        </p>

        <div className="export-buttons">
          <button className="pdf-btn" onClick={handleExportPDF} style={{ cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "8px" }}>
            <FiFileText /> Export PDF Report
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