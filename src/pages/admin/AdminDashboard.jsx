import React, { useState, useEffect } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/adminDashboard.css";
import { useAuth } from "../../context/AuthContext";
import { useData } from "../../context/DataContext";
import { api } from "../../services/api";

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
  const { user } = useAuth();
  const { activities, certificates, users } = useData();
  const [apiStats, setApiStats] = useState(null);

  useEffect(() => {
    let isMounted = true;
    api.admin.getDashboard()
      .then(res => {
        if (isMounted && res && res.success && res.data) {
          setApiStats(res.data);
        }
      })
      .catch(err => {
        console.warn("Admin dashboard API fetch notice:", err.message);
      });
    return () => { isMounted = false; };
  }, []);

  const displayName = user?.fullName || user?.name || "Administrator";

  const studentCount = apiStats?.totalStudents ?? (users.filter(u => u.role === "student").length || 520);
  const facultyCount = apiStats?.totalFaculty ?? (users.filter(u => u.role === "faculty").length || 45);
  const departmentCount = apiStats?.totalDepartments ?? 8;
  const certificateCount = apiStats?.totalCertificates ?? (certificates.length || 1245);
  const activityCount = apiStats?.totalActivities ?? (activities.length || 380);

  return (
    <DashboardLayout>
      <div className="admin-banner">
        <h1>Welcome, {displayName} 👋</h1>
        <p>
          Monitor students, faculty, departments and overall system performance.
        </p>
      </div>

      <div className="dashboard-grid">
        <DashboardCard
          title="Students"
          value={studentCount}
          growth="+20"
          color="#3B82F6"
          icon={<FiUsers />}
        />

        <DashboardCard
          title="Faculty"
          value={facultyCount}
          growth="+3"
          color="#10B981"
          icon={<FiUserCheck />}
        />

        <DashboardCard
          title="Departments"
          value={departmentCount}
          growth="+1"
          color="#8B5CF6"
          icon={<FiLayers />}
        />

        <DashboardCard
          title="Certificates"
          value={certificateCount}
          growth="+35"
          color="#F59E0B"
          icon={<FiAward />}
        />

        <DashboardCard
          title="Activities"
          value={activityCount}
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