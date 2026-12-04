import React, { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "../../styles/UserRoleManagement.css";
import UserRoleToolbar from "../../components/UserRoleToolbar";
import UserRoleTable from "../../components/UserRoleTable";

function UserRoleManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1>User Role Management</h1>
        <p>Manage RBAC permissions and account status for students, faculty, and admins.</p>
      </div>

      <UserRoleToolbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        roleFilter={roleFilter}
        onRoleChange={setRoleFilter}
      />
      <UserRoleTable searchTerm={searchTerm} roleFilter={roleFilter} />
    </DashboardLayout>
  );
}

export default UserRoleManagement;
