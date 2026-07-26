import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/facultyDashboard.css";

import DashboardCard from "../../components/DashboardCard";
import NotificationCard from "../../components/NotificationCard";
import PerformanceChart from "../../components/PerformanceChart";

import {
  FiUsers,
  FiClock,
  FiCheckCircle,
  FiBarChart2,
} from "react-icons/fi";

function FacultyDashboard() {
  return (
    <DashboardLayout>

      <div className="faculty-banner">

        <h1>Welcome Back, Faculty 👋</h1>

        <p>
          Manage student activities, verify certificates,
          and monitor student progress.
        </p>

      </div>

      <div className="dashboard-grid">

        <DashboardCard
          title="Students"
          value="520"
          growth="+18"
          color="#3B82F6"
          icon={<FiUsers />}
        />

        <DashboardCard
          title="Pending Verification"
          value="18"
          growth="+4"
          color="#F59E0B"
          icon={<FiClock />}
        />

        <DashboardCard
          title="Verified"
          value="245"
          growth="+12"
          color="#10B981"
          icon={<FiCheckCircle />}
        />

        <DashboardCard
          title="Reports"
          value="12"
          growth="+2"
          color="#8B5CF6"
          icon={<FiBarChart2 />}
        />

      </div>

      <div className="middle-section">

        <PerformanceChart />

        <NotificationCard />

      </div>

    </DashboardLayout>
  );
}

export default FacultyDashboard;