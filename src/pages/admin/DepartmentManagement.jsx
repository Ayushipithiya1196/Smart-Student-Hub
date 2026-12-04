import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/departmentManagement.css";
import DepartmentToolbar from "../../components/DepartmentToolbar";
import DepartmentTable from "../../components/DepartmentTable";

function DepartmentManagement() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>Department Management</h1>
        <p>Manage academic departments, HOD assignments, and NAAC/NBA accreditation status.</p>
      </div>

      <DepartmentToolbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <DepartmentTable searchTerm={searchTerm} />
    </DashboardLayout>
  );
}

export default DepartmentManagement;
