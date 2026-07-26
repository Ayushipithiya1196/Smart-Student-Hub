import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/dashboard.css";

import DashboardCard from "../../components/DashboardCard";
import QuickActions from "../../components/QuickActions";
import NotificationCard from "../../components/NotificationCard";
import UpcomingEvents from "../../components/UpcomingEvents";
import PerformanceChart from "../../components/PerformanceChart";
import CertificatePieChart from "../../components/CertificatePieChart";
import ActivityBarChart from "../../components/ActivityBarChart";

import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiTrendingUp,
} from "react-icons/fi";

function Dashboard() {
  return (
    <DashboardLayout>
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div>
          <h1>Welcome Back, Ayushi 👋</h1>

          <p>
            Track your achievements, activities,
            certificates and academic progress
            from one place.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="dashboard-grid">
        <DashboardCard
          title="Certificates"
          value="25"
          growth="+12%"
          color="#3B82F6"
          icon={<FiAward />}
        />

        <DashboardCard
          title="Activities"
          value="18"
          growth="+8%"
          color="#8B5CF6"
          icon={<FiBookOpen />}
        />

        <DashboardCard
          title="Internships"
          value="4"
          growth="+2"
          color="#10B981"
          icon={<FiBriefcase />}
        />

        <DashboardCard
          title="Portfolio Score"
          value="92%"
          growth="+6%"
          color="#F59E0B"
          icon={<FiTrendingUp />}
        />
      </div>

      {/* Charts */}
      <div className="middle-section">
        <PerformanceChart />
        <CertificatePieChart />
      </div>

      {/* Activity + Notifications */}
      <div className="middle-section">
        <ActivityBarChart />
        <NotificationCard />
      </div>

      {/* Bottom */}
      <div className="bottom-section">
        <QuickActions />
        <UpcomingEvents />
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;