import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/adminDashboard.css";

import DashboardCard from "../../components/DashboardCard";
import PerformanceChart from "../../components/PerformanceChart";
import ActivityBarChart from "../../components/ActivityBarChart";
import CertificatePieChart from "../../components/CertificatePieChart";

import {
  FiUsers,
  FiUserCheck,
  FiLayers,
  FiAward,
  FiBookOpen,
} from "react-icons/fi";

function AdminDashboard() {
  return (
    <DashboardLayout>

      <div className="admin-banner">

        <h1>Welcome, Administrator 👋</h1>

        <p>
          Monitor students, faculty, departments and overall system performance.
        </p>

      </div>

      <div className="dashboard-grid">

        <DashboardCard
          title="Students"
          value="520"
          growth="+20"
          color="#3B82F6"
          icon={<FiUsers />}
        />

        <DashboardCard
          title="Faculty"
          value="45"
          growth="+3"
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

    </DashboardLayout>
  );
}

export default AdminDashboard;