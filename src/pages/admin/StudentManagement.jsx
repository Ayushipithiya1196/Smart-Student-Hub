import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/studentManagement.css";

import StudentManagementTable from "../../components/StudentManagementTable";
import StudentManagementToolbar from "../../components/StudentManagementToolbar";

function StudentManagement() {
  return (
    <DashboardLayout>

      <div className="page-header">

        <h1>Student Management</h1>

        <p>
          Add, update and manage student records.
        </p>

      </div>

      <StudentManagementToolbar />

      <StudentManagementTable />

    </DashboardLayout>
  );
}

export default StudentManagement;