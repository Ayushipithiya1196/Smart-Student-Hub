import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/studentDetails.css";

import DashboardCard from "../../components/DashboardCard";

import {
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiTrendingUp,
} from "react-icons/fi";

function StudentDetails() {
  return (
    <DashboardLayout>

      <div className="student-header">

        <h1>Ayushi Pithiya</h1>

        <p>
          Computer Engineering • Semester 7
        </p>

      </div>

      <div className="student-info">

        <div>
          <strong>Email</strong>
          <p>ayushi@example.com</p>
        </div>

        <div>
          <strong>Enrollment No.</strong>
          <p>CE22045</p>
        </div>

        <div>
          <strong>Department</strong>
          <p>Computer Engineering</p>
        </div>

        <div>
          <strong>CGPA</strong>
          <p>8.9</p>
        </div>

      </div>

      <div className="dashboard-grid">

        <DashboardCard
          title="Certificates"
          value="25"
          growth="+3"
          color="#3B82F6"
          icon={<FiAward />}
        />

        <DashboardCard
          title="Activities"
          value="18"
          growth="+2"
          color="#8B5CF6"
          icon={<FiBookOpen />}
        />

        <DashboardCard
          title="Internships"
          value="4"
          growth="+1"
          color="#10B981"
          icon={<FiBriefcase />}
        />

        <DashboardCard
          title="Portfolio Score"
          value="92%"
          growth="+4%"
          color="#F59E0B"
          icon={<FiTrendingUp />}
        />

      </div>

    </DashboardLayout>
  );
}

export default StudentDetails;