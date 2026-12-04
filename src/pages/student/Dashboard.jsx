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
  FiCheckCircle,
  FiCalendar,
  FiStar,
} from "react-icons/fi";

function Dashboard() {
  const { user } = useAuth();
  const { activities, certificates } = useData();

  const displayName = user?.fullName || user?.name || "Student";
  const cgpa = user?.cgpa ?? 8.95;
  const attendance = user?.attendancePercentage ?? 92;

  const myActivities = activities.filter(
    (a) => !user?.studentId || !a.studentId || a.studentId === user.studentId || a.student === user._id
  );
  const effectiveActs = myActivities.length > 0 ? myActivities : activities;

  const myCertificatesCount = certificates.length;
  const myActivitiesCount = effectiveActs.length;
  const approvedActs = effectiveActs.filter((a) => a.status === "Approved");
  const pendingCount = effectiveActs.filter((a) => a.status === "Pending").length;
  const internshipsCount = effectiveActs.filter((a) => a.category === "Internship").length;
  const earnedCredits = approvedActs.reduce((sum, a) => sum + (Number(a.credits) || 2), 0);
  const portfolioScore = Math.min(100, 65 + approvedActs.length * 6 + myCertificatesCount * 3) + "%";

  return (
    <DashboardLayout>
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div>
          <h1>Welcome Back, {displayName} 👋</h1>
          <p>
            {user?.department || "Computer Science & Engineering"} • {user?.semester || "Semester 7"} • Track academic performance, attendance, activity credits, and verified credentials.
          </p>
        </div>
      </div>

      {/* Real-time Academic + Co-curricular Metrics */}
      <div className="dashboard-grid">
        <DashboardCard
          title="Current CGPA"
          value={`${cgpa} / 10`}
          growth="Academic"
          color="#2563EB"
          icon={<FiStar />}
        />

        <DashboardCard
          title="Attendance"
          value={`${attendance}%`}
          growth="Eligible"
          color="#10B981"
          icon={<FiCalendar />}
        />

        <DashboardCard
          title="Activity Credits"
          value={`${earnedCredits} Cr`}
          growth={`${approvedActs.length} Verified`}
          color="#8B5CF6"
          icon={<FiCheckCircle />}
        />

        <DashboardCard
          title="Certificates"
          value={myCertificatesCount}
          growth={`+${myCertificatesCount}`}
          color="#3B82F6"
          icon={<FiAward />}
        />

        <DashboardCard
          title="Total Activities"
          value={myActivitiesCount}
          growth={`${pendingCount} Pending`}
          color="#6366F1"
          icon={<FiBookOpen />}
        />

        <DashboardCard
          title="Internships"
          value={internshipsCount}
          growth="Career"
          color="#059669"
          icon={<FiBriefcase />}
        />

        <DashboardCard
          title="Portfolio Score"
          value={portfolioScore}
          growth="HEI Verified"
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
