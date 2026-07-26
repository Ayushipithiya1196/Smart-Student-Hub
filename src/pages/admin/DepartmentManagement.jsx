import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/departmentManagement.css";

import DepartmentToolbar from "../../components/DepartmentToolbar";
import DepartmentTable from "../../components/DepartmentTable";

function DepartmentManagement() {
  return (
    <DashboardLayout>

      <div className="page-header">

        <h1>Department Management</h1>

        <p>
          Manage departments and assign Heads of Department.
        </p>

      </div>

      <DepartmentToolbar />

      <DepartmentTable />

    </DashboardLayout>
  );
}

export default DepartmentManagement;