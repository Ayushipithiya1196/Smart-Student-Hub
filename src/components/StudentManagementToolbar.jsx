import React, { useState } from "react";
import "../styles/StudentManagementToolbar.css";
import { useData } from "../context/DataContext";
import { FiSearch, FiPlus } from "react-icons/fi";

function StudentManagementToolbar({ searchTerm = "", onSearchChange }) {
  const { addUser } = useData();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    studentId: "",
    email: "",
    department: "Computer Science & Engineering",
    academicYear: "4th Year",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) return;
    await addUser({
      ...form,
      name: form.fullName.trim(),
      role: "student",
      status: "Active",
    });
    setForm({ fullName: "", studentId: "", email: "", department: "Computer Science & Engineering", academicYear: "4th Year" });
    setOpen(false);
  };

  return (
    <>
      <div className="toolbar">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search students by name, ID, or department..."
            value={searchTerm}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
          />
        </div>

        <button className="add-btn" onClick={() => setOpen(true)}>
          <FiPlus />
          Add Student
        </button>
      </div>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "460px" }}>
            <div className="modal-header">
              <h2>Add New Student</h2>
              <button type="button" onClick={() => setOpen(false)}>✖</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="e.g. Rohan Verma" />
              </div>
              <div className="form-group">
                <label>Student / Enrollment ID</label>
                <input required value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} placeholder="e.g. CS2023102" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="student@college.edu" />
              </div>
              <div className="form-group">
                <label>Department</label>
                <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
                  <option>Computer Science & Engineering</option>
                  <option>Information Technology</option>
                  <option>AI & Data Science</option>
                  <option>Mechanical Engineering</option>
                </select>
              </div>
              <button type="submit" className="submit-btn">Create Student Account</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default StudentManagementToolbar;
