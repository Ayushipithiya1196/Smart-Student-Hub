import React, { useState, useEffect } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/facultyDashboard.css";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { api } from "../../services/api";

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
  const { user } = useAuth();
  const { activities, users } = useData();

  const [apiStats, setApiStats] = useState(null);

  useEffect(() => {
    let isMounted = true;
    api.faculty.getDashboard()
      .then(res => {
        if (isMounted && res && res.success && res.data) {
          setApiStats(res.data);
        }
      })
      .catch(err => {
        console.warn("Backend API dashboard fetch notice:", err.message);
      });
    return () => { isMounted = false; };
  }, []);

  const displayName = user?.fullName || user?.name || "Faculty Member";

  // Dynamic calculations combining backend API data & reactive DataContext state
  const totalStudents = apiStats?.totalStudents ?? (users.filter(u => u.role === "student").length || 520);
  const pendingCount = apiStats?.pendingCount ?? activities.filter(a => a.status === "Pending").length;
  const verifiedCount = apiStats?.approvedCount ?? activities.filter(a => a.status === "Approved").length;
  const reportsCount = apiStats?.totalActivities ?? (activities.length || 12);

  return (
    <DashboardLayout>
      <div className="faculty-banner">
        <h1>Welcome Back, {displayName} 👋</h1>
        <p>
          Manage student activities, verify certificates,
          and monitor student progress.
        </p>
      </div>

      <div className="dashboard-grid">
        <DashboardCard
          title="Students"
          value={totalStudents}
          growth="+18"
          color="#3B82F6"
          icon={<FiUsers />}
        />

        <DashboardCard
          title="Pending Verification"
          value={pendingCount}
          growth={pendingCount > 0 ? `+${pendingCount}` : "0"}
          color="#F59E0B"
          icon={<FiClock />}
        />

        <DashboardCard
          title="Verified"
          value={verifiedCount}
          growth={`+${verifiedCount}`}
          color="#10B981"
          icon={<FiCheckCircle />}
        />

        <DashboardCard
          title="Reports"
          value={reportsCount}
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