import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/facultyManagement.css";

import FacultyManagementToolbar from "../../components/FacultyManagementToolbar";
import FacultyManagementTable from "../../components/FacultyManagementTable";

function FacultyManagement() {
  return (
    <DashboardLayout>

      <div className="page-header">

        <h1>Faculty Management</h1>

        <p>
          Manage faculty members and their information.
        </p>

      </div>

      <FacultyManagementToolbar />

      <FacultyManagementTable />

    </DashboardLayout>
  );
}

export default FacultyManagement;