import React from "react";
import "../styles/FacultyManagementToolbar.css";
import { useData } from "../context/DataContext";
import { FiSearch, FiPlus } from "react-icons/fi";

function FacultyManagementToolbar() {
  const { addUser } = useData();

  const handleAddFaculty = () => {
    const name = prompt("Enter Faculty Name (e.g. Dr. Rajesh Sharma):");
    if (!name || !name.trim()) return;

    const department = prompt("Enter Faculty Department (e.g. Computer Science & Engineering):", "Computer Science & Engineering");
    const email = prompt("Enter Faculty Email:", `${name.toLowerCase().replace(/[^a-z]/g, "")}@demo.com`);

    addUser({
      name: name.trim(),
      fullName: name.trim(),
      email: email ? email.trim() : "faculty@demo.com",
      department: department || "Computer Science & Engineering",
      role: "faculty",
      status: "Active"
    });
  };

  return (
    <div className="toolbar">
      <div className="search-box">
        <FiSearch />
        <input
          type="text"
          placeholder="Search faculty..."
        />
      </div>

      <button
        className="add-btn"
        onClick={handleAddFaculty}
      >
        <FiPlus />
        Add Faculty
      </button>
    </div>
  );
}

export default FacultyManagementToolbar;