import React from "react";
import "../styles/StudentManagementToolbar.css";
import { useData } from "../context/DataContext";
import { FiSearch, FiPlus } from "react-icons/fi";

function StudentManagementToolbar() {
  const { addUser } = useData();

  const handleAddStudent = () => {
    const name = prompt("Enter Student Full Name (e.g. John Doe):");
    if (!name || !name.trim()) return;

    const studentId = prompt("Enter Student ID (e.g. CS2022099):", "CS2022099");
    const department = prompt("Enter Department:", "Computer Science & Engineering");
    const email = prompt("Enter Student Email:", `${name.toLowerCase().replace(/[^a-z]/g, "")}@demo.com`);

    addUser({
      name: name.trim(),
      fullName: name.trim(),
      studentId: studentId || "CS2022099",
      email: email ? email.trim() : "student@demo.com",
      department: department || "Computer Science & Engineering",
      role: "student",
      academicYear: "4th Year",
      status: "Active"
    });
  };

  return (
    <div className="toolbar">
      <div className="search-box">
        <FiSearch />
        <input
          type="text"
          placeholder="Search students..."
        />
      </div>

      <button
        className="add-btn"
        onClick={handleAddStudent}
      >
        <FiPlus />
        Add Student
      </button>
    </div>
  );
}

export default StudentManagementToolbar;