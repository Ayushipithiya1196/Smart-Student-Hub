import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/students.css";
import StudentTable from "../../components/StudentTable";
import StudentToolbar from "../../components/StudentToolbar";

function Students() {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>Students</h1>
        <p>View, mentor, and audit student activity records across departments.</p>
      </div>

      <StudentToolbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        departmentFilter={departmentFilter}
        onDepartmentChange={setDepartmentFilter}
      />

      <StudentTable
        searchTerm={searchTerm}
        departmentFilter={departmentFilter}
      />
    </DashboardLayout>
  );
}

export default Students;
