import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/dashboard.css";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";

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
  const { user } = useAuth();
  const { activities, certificates } = useData();

  const displayName = user?.fullName || user?.name || "Student";

  // Dynamic state calculations
  const myCertificatesCount = certificates.length;
  const myActivitiesCount = activities.length;
  const internshipsCount = activities.filter(a => a.category === "Internship" || a.type === "Internship").length || 4;
  const approvedCount = activities.filter(a => a.status === "Approved").length;
  const portfolioScore = Math.min(100, 70 + (approvedCount * 5) + (myCertificatesCount > 0 ? 12 : 0)) + "%";

  return (
    <DashboardLayout>
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div>
          <h1>Welcome Back, {displayName} 👋</h1>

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
          value={myCertificatesCount}
          growth={`+${myCertificatesCount}`}
          color="#3B82F6"
          icon={<FiAward />}
        />

        <DashboardCard
          title="Activities"
          value={myActivitiesCount}
          growth={`+${myActivitiesCount}`}
          color="#8B5CF6"
          icon={<FiBookOpen />}
        />

        <DashboardCard
          title="Internships"
          value={internshipsCount}
          growth={`+${internshipsCount}`}
          color="#10B981"
          icon={<FiBriefcase />}
        />

        <DashboardCard
          title="Portfolio Score"
          value={portfolioScore}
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