import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/adminReports.css";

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
} from "react-icons/fi";

function AdminReports() {

  return (

    <DashboardLayout>

      <div className="page-header">

        <h1>Reports & Analytics</h1>

        <p>
          View complete system analytics and reports.
        </p>

      </div>

      <div className="dashboard-grid">

        <DashboardCard
          title="Students"
          value="520"
          growth="+20"
          color="#2563EB"
          icon={<FiUsers />}
        />

        <DashboardCard
          title="Faculty"
          value="45"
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
          value="1245"
          growth="+35"
          color="#F59E0B"
          icon={<FiAward />}
        />

        <DashboardCard
          title="Activities"
          value="380"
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

        <h2>Export Reports</h2>

        <div className="export-buttons">

          <button className="pdf-btn">

            Export PDF

          </button>

          <button className="excel-btn">

            Export Excel

          </button>

        </div>

      </div>

    </DashboardLayout>

  );

}

export default AdminReports;