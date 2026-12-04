import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/studentManagement.css";
import StudentManagementTable from "../../components/StudentManagementTable";
import StudentManagementToolbar from "../../components/StudentManagementToolbar";

function StudentManagement() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>Student Management</h1>
        <p>Add, update, and manage student accounts across departments.</p>
      </div>

      <StudentManagementToolbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <StudentManagementTable searchTerm={searchTerm} />
    </DashboardLayout>
  );
}

export default StudentManagement;
