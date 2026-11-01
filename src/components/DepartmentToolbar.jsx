import React from "react";
import "../styles/DepartmentToolbar.css";
import { FiSearch, FiPlus } from "react-icons/fi";

function DepartmentToolbar() {
  const handleAddDepartment = () => {
    const name = prompt("Enter New Department Name (e.g. Chemical Engineering):");
    if (!name || !name.trim()) return;

    const hod = prompt("Enter Head of Department (HOD) Name:", "Dr. Sharma");

    const saved = localStorage.getItem("ssh_departments");
    let list = [];
    if (saved) {
      try { list = JSON.parse(saved); } catch {}
    }

    const newDept = {
      id: Date.now(),
      name: name.trim(),
      hod: hod || "HOD",
      students: 60,
      faculty: 8
    };

    const updated = [newDept, ...list];
    localStorage.setItem("ssh_departments", JSON.stringify(updated));
    window.location.reload();
  };

  return (
    <div className="toolbar">
      <div className="search-box">
        <FiSearch />
        <input
          type="text"
          placeholder="Search department..."
        />
      </div>

      <button
        className="add-btn"
        onClick={handleAddDepartment}
      >
        <FiPlus />
        Add Department
      </button>
    </div>
  );
}

export default DepartmentToolbar;