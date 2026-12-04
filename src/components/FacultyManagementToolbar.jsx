import React, { useState } from "react";
import "../styles/FacultyManagementToolbar.css";
import { useData } from "../context/DataContext";
import { FiSearch, FiPlus } from "react-icons/fi";

function FacultyManagementToolbar({ searchTerm = "", onSearchChange }) {
  const { addUser } = useData();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    department: "Computer Science & Engineering",
    designation: "Associate Professor & Academic Verifier",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) return;
    await addUser({
      ...form,
      name: form.fullName.trim(),
      role: "faculty",
      status: "Active",
    });
    setForm({ fullName: "", email: "", department: "Computer Science & Engineering", designation: "Associate Professor & Academic Verifier" });
    setOpen(false);
  };

  return (
    <>
      <div className="toolbar">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search faculty by name or department..."
            value={searchTerm}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
          />
        </div>

        <button className="add-btn" onClick={() => setOpen(true)}>
          <FiPlus />
          Add Faculty
        </button>
      </div>

      {open && (
        <div className="modal-overlay" onClick={() => setOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "460px" }}>
            <div className="modal-header">
              <h2>Add Faculty Verifier</h2>
              <button type="button" onClick={() => setOpen(false)}>✖</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Faculty Name</label>
                <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="e.g. Dr. Sunita Mehta" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="faculty@college.edu" />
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
              <div className="form-group">
                <label>Designation</label>
                <input value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} />
              </div>
              <button type="submit" className="submit-btn">Create Faculty Account</button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default FacultyManagementToolbar;
