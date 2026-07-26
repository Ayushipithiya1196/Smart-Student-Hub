import React from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/userRoleManagement.css";

import UserRoleToolbar from "../../components/UserRoleToolbar";
import UserRoleTable from "../../components/UserRoleTable";

function UserRoleManagement() {
  return (
    <DashboardLayout>

      <div className="page-header">

        <h1>User Role Management</h1>

        <p>
          Manage user roles and account status.
        </p>

      </div>

      <UserRoleToolbar />

      <UserRoleTable />

    </DashboardLayout>
  );
}

export default UserRoleManagement;