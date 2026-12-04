import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/facultyManagement.css";
import FacultyManagementToolbar from "../../components/FacultyManagementToolbar";
import FacultyManagementTable from "../../components/FacultyManagementTable";

function FacultyManagement() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>Faculty Management</h1>
        <p>Manage faculty verifiers, mentors, and department coordinators.</p>
      </div>

      <FacultyManagementToolbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <FacultyManagementTable searchTerm={searchTerm} />
    </DashboardLayout>
  );
}

export default FacultyManagement;
