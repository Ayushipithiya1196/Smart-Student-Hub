import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/facultyReports.css";

import DashboardCard from "../../components/DashboardCard";
import PerformanceChart from "../../components/PerformanceChart";
import ActivityBarChart from "../../components/ActivityBarChart";
import CertificatePieChart from "../../components/CertificatePieChart";

import {
  FiUsers,
  FiAward,
  FiBookOpen,
  FiClock
} from "react-icons/fi";

function FacultyReports() {

  return (

    <DashboardLayout>

      <div className="page-header">

        <h1>Faculty Reports</h1>

        <p>
          Analytics and reports of student achievements.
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
          title="Certificates"
          value="245"
          growth="+15"
          color="#10B981"
          icon={<FiAward />}
        />

        <DashboardCard
          title="Activities"
          value="380"
          growth="+10"
          color="#8B5CF6"
          icon={<FiBookOpen />}
        />

        <DashboardCard
          title="Pending"
          value="18"
          growth="-2"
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