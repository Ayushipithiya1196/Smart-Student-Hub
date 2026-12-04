import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/facultyReports.css";
import { useData } from "../../context/DataContext";
import { exportToCSV } from "../../utils/helpers";
import DashboardCard from "../../components/DashboardCard";
import PerformanceChart from "../../components/PerformanceChart";
import ActivityBarChart from "../../components/ActivityBarChart";
import CertificatePieChart from "../../components/CertificatePieChart";

import {
  FiUsers,
  FiAward,
  FiBookOpen,
  FiClock,
  FiDownload,
} from "react-icons/fi";

function FacultyReports() {
  const { users, activities, certificates, showToast } = useData();

  const totalStudents = users.filter((u) => u.role === "student").length;
  const approvedCount = activities.filter((a) => a.status === "Approved").length;
  const pendingCount = activities.filter((a) => a.status === "Pending").length;

  const handleExport = () => {
    const rows = activities.map((a) => ({
      Student: a.studentName,
      StudentID: a.studentId,
      Department: a.department,
      Title: a.title,
      Category: a.category,
      Credits: a.credits || 2,
      Status: a.status,
      Date: a.startDate || a.submittedDate,
    }));
    exportToCSV(rows, `Faculty_Department_Report_${Date.now()}.csv`);
    showToast("Faculty report CSV exported!", "success");
  };

  return (
    <DashboardLayout>
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h1>Faculty Reports</h1>
          <p>Real-time analytics of student achievements, verification throughput, and department progress.</p>
        </div>
        <button
          onClick={handleExport}
          style={{
            padding: "10px 18px",
            background: "#2563EB",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            fontWeight: 600,
            fontSize: "13px",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
          }}
        >
          <FiDownload /> Export Department CSV
        </button>
      </div>

      <div className="dashboard-grid">
        <DashboardCard
          title="Students"
          value={totalStudents}
          growth="Active"
          color="#3B82F6"
          icon={<FiUsers />}
        />

        <DashboardCard
          title="Certificates"
          value={certificates.length}
          growth={`${approvedCount} Approved`}
          color="#10B981"
          icon={<FiAward />}
        />

        <DashboardCard
          title="Total Activities"
          value={activities.length}
          growth="Tracked"
          color="#8B5CF6"
          icon={<FiBookOpen />}
        />

        <DashboardCard
          title="Pending Queue"
          value={pendingCount}
          growth={pendingCount > 0 ? "Needs Review" : "Cleared"}
          color="#F59E0B"
          icon={<FiClock />}
        />
      </div>

      <div className="middle-section">
        <PerformanceChart />
        <CertificatePieChart />
      </div>

      <div className="middle-section">
        <ActivityBarChart />
      </div>
    </DashboardLayout>
  );
}

export default FacultyReports;
