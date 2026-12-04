import React from "react";
import "../styles/StudentToolbar.css";
import { FiSearch } from "react-icons/fi";

function StudentToolbar({ searchTerm = "", onSearchChange, departmentFilter = "All", onDepartmentChange }) {
  return (
    <div className="toolbar" style={{ flexWrap: "wrap", gap: "12px" }}>
      <div className="search-box">
        <FiSearch />
        <input
          placeholder="Search student by name, ID, or email..."
          value={searchTerm}
          onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
        />
      </div>

      <div className="toolbar-right">
        <select
          value={departmentFilter}
          onChange={(e) => onDepartmentChange && onDepartmentChange(e.target.value)}
          className="filter-btn"
          style={{ padding: "8px 12px", borderRadius: "10px", border: "1px solid #E2E8F0", background: "#fff", cursor: "pointer" }}
        >
          <option value="All">All Departments</option>
          <option value="Computer Science & Engineering">Computer Science & Engineering</option>
          <option value="Information Technology">Information Technology</option>
          <option value="AI & Data Science">AI & Data Science</option>
          <option value="Mechanical Engineering">Mechanical Engineering</option>
        </select>
      </div>
    </div>
  );
}

export default StudentToolbar;
