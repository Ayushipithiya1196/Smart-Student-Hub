import React from "react";
import "../styles/UserRoleToolbar.css";
import { FiSearch } from "react-icons/fi";

function UserRoleToolbar({ searchTerm = "", onSearchChange, roleFilter = "All", onRoleChange }) {
  return (
    <div className="toolbar">
      <div className="search-box">
        <FiSearch />
        <input
          type="text"
          placeholder="Search user by name or email..."
          value={searchTerm}
          onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
        />
      </div>

      <select
        value={roleFilter}
        onChange={(e) => onRoleChange && onRoleChange(e.target.value)}
        className="filter-btn"
        style={{ padding: "8px 12px", borderRadius: "10px", border: "1px solid #E2E8F0", background: "#fff", cursor: "pointer" }}
      >
        <option value="All">All Roles</option>
        <option value="student">Student</option>
        <option value="faculty">Faculty</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}

export default UserRoleToolbar;
